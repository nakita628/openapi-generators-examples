import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ContactSchema,
  ConvertVisitorRequestSchema,
  ErrorSchema,
  IntercomVersionSchema,
  UpdateVisitorRequestSchema,
  VisitorSchema,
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

export const visitorsHandler = new Hono()
  .get(
    '/visitors',
    describeRoute({
      summary: 'Retrieve a visitor with User ID',
      tags: ['Visitors'],
      operationId: 'retrieveVisitorWithUserId',
      description:
        'You can fetch the details of a single visitor.\n\nRequires the `read_single_user`, `read_users_companies` or `read_write_users` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'visitor',
                    id: '6762f3101bb69f9f2193bc64',
                    user_id: '3ecf64d0-9ed1-4e9f-88e1-da7d6e6782f3',
                    anonymous: true,
                    email: '',
                    phone: null,
                    name: null,
                    pseudonym: null,
                    avatar: { type: 'avatar', image_url: null },
                    app_id: 'this_is_an_id722_that_should_be_at_least_',
                    companies: { type: 'company.list', companies: [] },
                    location_data: {},
                    last_request_at: null,
                    created_at: 1734538000,
                    remote_created_at: 1734538000,
                    signed_up_at: 1734538000,
                    updated_at: 1734538000,
                    session_count: 0,
                    social_profiles: { type: 'social_profile.list', social_profiles: [] },
                    owner_id: null,
                    unsubscribed_from_emails: false,
                    marked_email_as_spam: false,
                    has_hard_bounced: false,
                    tags: { type: 'tag.list', tags: [] },
                    segments: { type: 'segment.list', segments: [] },
                    custom_attributes: {},
                    referrer: null,
                    utm_campaign: null,
                    utm_content: null,
                    utm_medium: null,
                    utm_source: null,
                    utm_term: null,
                    do_not_track: null,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(VisitorSchema)),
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
                    request_id: '1d7f49b3-10bc-4bf8-a28a-1ac95de3a6ff',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '7b09e4d2-61c8-4530-9a7f-284c60b5e1d3',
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
          description: 'Visitor not found',
          content: {
            'application/json': {
              examples: {
                'Visitor not found': {
                  value: {
                    type: 'error.list',
                    request_id: '3c1b017d-39fb-4d13-8cc9-540ad0d37106',
                    errors: [{ code: 'not_found', message: 'Visitor Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ user_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/visitors',
    describeRoute({
      summary: 'Update a visitor',
      tags: ['Visitors'],
      operationId: 'updateVisitor',
      description:
        'Sending a PUT request to `/visitors` will result in an update of an existing Visitor.\n\n**Option 1.** You can update a visitor by passing in the `user_id` of the visitor in the Request body.\n\n**Option 2.** You can update a visitor by passing in the `id` of the visitor in the Request body.\n\nSending an `email` promotes the visitor to a lead. When that happens the response is a contact object with a `role` of `lead`, not a visitor object.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'visitor',
                    id: '6762f30c1bb69f9f2193bc5e',
                    user_id: '3ecf64d0-9ed1-4e9f-88e1-da7d6e6782f3',
                    anonymous: true,
                    email: '',
                    phone: null,
                    name: 'Gareth Bale',
                    pseudonym: 'Violet Suitcase',
                    avatar: {
                      type: 'avatar',
                      image_url:
                        'https://static.intercomassets.com/app/pseudonym_avatars_2019/violet-suitcase.png',
                    },
                    app_id: 'this_is_an_id716_that_should_be_at_least_',
                    companies: { type: 'company.list', companies: [] },
                    location_data: {},
                    last_request_at: null,
                    created_at: 1734537996,
                    remote_created_at: 1734537996,
                    signed_up_at: 1734537996,
                    updated_at: 1734537997,
                    session_count: 0,
                    social_profiles: { type: 'social_profile.list', social_profiles: [] },
                    owner_id: null,
                    unsubscribed_from_emails: false,
                    marked_email_as_spam: false,
                    has_hard_bounced: false,
                    tags: { type: 'tag.list', tags: [] },
                    segments: { type: 'segment.list', segments: [] },
                    custom_attributes: {},
                    referrer: null,
                    utm_campaign: null,
                    utm_content: null,
                    utm_medium: null,
                    utm_source: null,
                    utm_term: null,
                    do_not_track: null,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(VisitorSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'No identifier supplied': {
                  value: {
                    type: 'error.list',
                    request_id: '2a71c4e6-85d0-4b93-9f18-6c0e3b7a52d4',
                    errors: [{ code: '400', message: 'Visitor id or user_id must be supplied' }],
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
                    request_id: '3f474ec4-4e61-42ee-9acc-eac64982e393',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '8f25b071-3ca9-4d68-b4e0-5719c2a6f30e',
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
          description: 'visitor Not Found',
          content: {
            'application/json': {
              examples: {
                'visitor Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '6a6d5522-54e2-437d-8fd0-1109686af965',
                    errors: [{ code: 'not_found', message: 'Visitor Not Found' }],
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
    validator('json', toStandardSchemaV1(UpdateVisitorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/visitors/convert',
    describeRoute({
      summary: 'Convert a visitor',
      tags: ['Visitors'],
      operationId: 'convertVisitor',
      description:
        "You can merge a Visitor to a Contact of role type `lead` or `user`.\n\n> 📘 What happens upon a visitor being converted?\n>\n> If the User exists, then the Visitor will be merged into it, the Visitor deleted and the User returned. If the User does not exist, the Visitor will be converted to a User, with the User identifiers replacing it's Visitor identifiers.\n\nIdentify the visitor with `visitor.id` or `visitor.user_id`. The `user` object is required when `type` is `user`, and is not read when `type` is `lead`.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n",
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'contact',
                    id: '6762f3141bb69f9f2193bc6b',
                    workspace_id: 'this_is_an_id728_that_should_be_at_least_',
                    external_id: null,
                    role: 'user',
                    email: 'foo@bar.com',
                    email_domain: 'bar.com',
                    email_verified: false,
                    phone: null,
                    name: null,
                    avatar: null,
                    owner_id: null,
                    social_profiles: { type: 'list', data: [] },
                    has_hard_bounced: false,
                    marked_email_as_spam: false,
                    unsubscribed_from_emails: false,
                    created_at: 1734538004,
                    updated_at: 1734538005,
                    signed_up_at: 1734538004,
                    last_seen_at: null,
                    last_replied_at: null,
                    last_contacted_at: null,
                    last_email_opened_at: null,
                    last_email_clicked_at: null,
                    language_override: null,
                    browser: null,
                    browser_version: null,
                    browser_language: null,
                    os: null,
                    location: {
                      type: 'location',
                      country: null,
                      region: null,
                      city: null,
                      country_code: null,
                      continent_code: null,
                    },
                    android_app_name: null,
                    android_app_version: null,
                    android_device: null,
                    android_os_version: null,
                    android_sdk_version: null,
                    android_last_seen_at: null,
                    ios_app_name: null,
                    ios_app_version: null,
                    ios_device: null,
                    ios_os_version: null,
                    ios_sdk_version: null,
                    ios_last_seen_at: null,
                    custom_attributes: {},
                    tags: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f3141bb69f9f2193bc6b/tags',
                      total_count: 0,
                      has_more: false,
                    },
                    notes: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f3141bb69f9f2193bc6b/notes',
                      total_count: 0,
                      has_more: false,
                    },
                    companies: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f3141bb69f9f2193bc6b/companies',
                      total_count: 0,
                      has_more: false,
                    },
                    opted_out_subscription_types: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f3141bb69f9f2193bc6b/subscriptions',
                      total_count: 0,
                      has_more: false,
                    },
                    opted_in_subscription_types: {
                      type: 'list',
                      data: [],
                      url: '/contacts/6762f3141bb69f9f2193bc6b/subscriptions',
                      total_count: 0,
                      has_more: false,
                    },
                    utm_campaign: null,
                    utm_content: null,
                    utm_medium: null,
                    utm_source: null,
                    utm_term: null,
                    referrer: null,
                    sms_consent: false,
                    unsubscribed_from_sms: false,
                    enabled_push_messaging: null,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ContactSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'No visitor identifier supplied': {
                  value: {
                    type: 'error.list',
                    request_id: '9e4b2c07-61da-4f85-93b0-c7a1e568d234',
                    errors: [{ code: '400', message: 'Visitor id or user_id must be supplied' }],
                  },
                },
                'Missing or unknown type': {
                  value: {
                    type: 'error.list',
                    request_id: '41c70e93-8b26-4d5a-a9f7-02e6b1c38045',
                    errors: [
                      {
                        code: 'type_mismatch',
                        message: "The type attribute provided should be either 'user' or 'lead'",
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
                    request_id: 'b3e71306-0600-41e4-9f44-83b52906d2b7',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '6b58d204-3f91-4e7c-85a0-d2f71e634b09',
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
          description: 'Visitor not found',
          content: {
            'application/json': {
              examples: {
                'Visitor not found': {
                  value: {
                    type: 'error.list',
                    request_id: '0a7e53c1-9268-4bd4-83f6-1c5027e9a4b8',
                    errors: [{ code: 'not_found', message: 'Visitor Not Found' }],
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
    validator('json', toStandardSchemaV1(ConvertVisitorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
