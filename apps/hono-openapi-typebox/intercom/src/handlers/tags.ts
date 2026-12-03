import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateOrUpdateTagRequestSchema,
  ErrorSchema,
  IntercomVersionSchema,
  TagBasicSchema,
  TagCreateResponseSchema,
  TagCompanyRequestSchema,
  TagListSchema,
  TagMultipleUsersRequestSchema,
  UntagCompanyRequestSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const tagsHandler = new Hono()
  .get(
    '/tags',
    describeRoute({
      summary: 'List all tags',
      tags: ['Tags'],
      operationId: 'listTags',
      description:
        'You can fetch a list of all tags for a given workspace.\n\nPassing `id` returns that one tag object instead of a list. Passing `taggable_type` returns a list of the tags applied to a single contact or company.\n\nRequires the `read_tags` or `read_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: { type: 'list', data: [{ type: 'tag', id: '102', name: 'Manual tag 1' }] },
                },
                'single tag': { value: { type: 'tag', id: '102', name: 'Manual tag 1' } },
              },
              schema: resolver(toStandardSchemaV1(Type.Union([TagListSchema, TagBasicSchema]))),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '2859da57-c83f-405c-8166-240a312442a3',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '7a4e0c61-9b35-4d28-8f70-c2a916e5473d',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Tag, contact or company not found',
          content: {
            'application/json': {
              examples: {
                'Tag not found': {
                  value: {
                    type: 'error.list',
                    request_id: '0c93d5a8-62f1-4e37-b54a-8d7016c9f2be',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
                'Contact not found': {
                  value: {
                    type: 'error.list',
                    request_id: '93e157b4-d0a2-4c86-bf39-5e702a1c4d86',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
                'Company not found': {
                  value: {
                    type: 'error.list',
                    request_id: '2d6f81e0-4a37-49b5-91c8-607de4a2b3f5',
                    errors: [{ code: 'company_not_found', message: 'Company Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          taggable_type: Type.Optional(Type.Union([Type.Literal('user'), Type.Literal('company')])),
          taggable_id: Type.Optional(Type.String()),
          user_id: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          company_id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    describeRoute({
      summary: 'Create or update a tag, Tag or untag companies, Tag contacts',
      tags: ['Tags'],
      operationId: 'createTag',
      description:
        'You can use this endpoint to perform the following operations:\n\n  **1. Create a new tag:** You can create a new tag by passing in the tag name as specified in "Create or Update Tag Request Payload" described below.\n\n  **2. Update an existing tag:** You can update an existing tag by passing the id of the tag as specified in "Create or Update Tag Request Payload" described below.\n\n  **3. Tag Companies:** You can tag single company or a list of companies. You can tag a company by passing in the tag name and the company details as specified in "Tag Company Request Payload" described below. Also, if the tag doesn\'t exist then a new one will be created automatically.\n\n  **4. Untag Companies:** You can untag a single company or a list of companies. You can untag a company by passing in the tag id and the company details as specified in "Untag Company Request Payload" described below.\n\n  **5. Tag Multiple Users:** You can tag a list of users. You can tag the users by passing in the tag name and the user details as specified in "Tag Users Request Payload" described below.\n\nEach operation will return a tag object.\n\nContacts and companies listed in `users` or `companies` that do not exist are skipped: they are left out of the `users` and `companies` arrays in the response and the request still succeeds. With `ids_to_add` it depends on `taggable_type`: a contact id that does not exist returns a 404, while a company id that does not exist is skipped. With `ids_to_add`, the `users` and `companies` arrays in the response are always empty, and a 404 still leaves the tag created or renamed.\n\nRequires the `write_tags` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Action successful',
          content: {
            'application/json': {
              examples: {
                'Action successful': {
                  value: { type: 'tag', id: '105', name: 'test', users: [], companies: [] },
                },
                'Companies tagged': {
                  value: {
                    type: 'tag',
                    id: '105',
                    name: 'test',
                    users: [],
                    companies: [{ id: '6329e838deab40166d1a5400', tagged: true }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(TagCreateResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid parameters',
          content: {
            'application/json': {
              examples: {
                'Invalid parameters': {
                  value: {
                    type: 'error.list',
                    request_id: '33a05108-3bf7-411f-a270-72db40b5a31c',
                    errors: [{ code: 'parameter_invalid', message: 'invalid tag parameters' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'f230e3a7-00a9-456b-bf1c-2ad4b7dc49f6',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '6e02b8d5-91c7-4a30-bf68-74d1e953c0a2',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Tag or contact not found',
          content: {
            'application/json': {
              examples: {
                'Tag not found': {
                  value: {
                    type: 'error.list',
                    request_id: '8f51c0a4-2d79-4e36-9b1a-50c7d2e86f43',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
                'Contact in ids_to_add not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'd7b4169e-35fa-4c80-91d2-6e0853a7bc15',
                    errors: [{ code: 'not_found', message: 'User Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          CreateOrUpdateTagRequestSchema,
          TagCompanyRequestSchema,
          UntagCompanyRequestSchema,
          TagMultipleUsersRequestSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tag_id',
    describeRoute({
      summary: 'Find a specific tag',
      tags: ['Tags'],
      operationId: 'findTag',
      description:
        'You can fetch the details of tags that are on the workspace by their id.\nThis will return a tag object.\n\nRequires the `read_tags` or `read_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Tag found',
          content: {
            'application/json': {
              examples: { 'Tag found': { value: { type: 'tag', id: '113', name: 'Manual tag' } } },
              schema: resolver(toStandardSchemaV1(TagBasicSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'c1c0477c-5b80-4874-be65-01ec8a9ffe14',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a05f7362-c194-4d8b-9e27-f63b85c1d409',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Tag not found',
          content: {
            'application/json': {
              examples: {
                'Tag not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'e20c89d2-29c6-4abb-aa3d-c860e1cec1ca',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tag_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag_id',
    describeRoute({
      summary: 'Delete tag',
      tags: ['Tags'],
      operationId: 'deleteTag',
      description:
        'You can delete the details of tags that are on the workspace by passing in the id.\n\nRequires the `write_tags` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': { description: 'Successful' },
        '400': {
          description: 'Tag has dependent objects',
          content: {
            'application/json': {
              examples: {
                'Tag has dependent objects': {
                  value: {
                    type: 'error.list',
                    request_id: '28960d1e-a056-46c0-bf18-a0d798eb889f',
                    errors: [
                      {
                        code: 'tag_has_dependent_objects',
                        message: 'Unable to delete Tag with dependent objects. Segments: Seg 1.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '90a369be-14bb-48d1-8ed6-6287976f6a64',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '1b8e4790-ad35-42f6-8c01-9e5d73a2bf64',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              examples: {
                'Resource not found': {
                  value: {
                    type: 'error.list',
                    request_id: '49536975-bbc5-4a2f-ab8b-7928275cb4d3',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tag_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
