import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GroupSchema } from '../components'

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

export const groupsHandler = new Hono()
  .get(
    '/groups',
    describeRoute({
      operationId: 'search_groups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    end_index: Type.Optional(
                      Type.Integer({
                        description:
                          'The index of the last group being returned (an integer between start_index and num_groups).',
                      }),
                    ),
                    groups: Type.Optional(Type.Array(GroupSchema)),
                    num_groups: Type.Optional(
                      Type.Integer({ description: 'The total number of groups available.' }),
                    ),
                    num_pages: Type.Optional(
                      Type.Integer({ description: 'The total number of pages available.' }),
                    ),
                    page: Type.Optional(
                      Type.Integer({
                        description: 'The page number of the groups being returned.',
                      }),
                    ),
                    per_page: Type.Optional(
                      Type.Integer({
                        description: 'The number of groups being returned per page.',
                      }),
                    ),
                    start_index: Type.Optional(
                      Type.Integer({
                        description:
                          'The index of the first group being returned (an integer between 1 and num_groups).',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The groups and paging data.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Search groups',
      tags: ['groups'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          distance: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '100',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 150,
                () => 'must be <= 150',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          country: Type.Optional(Type.String()),
          region: Type.Optional(Type.String()),
          postal_code: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/multiple',
    describeRoute({
      operationId: 'get_groups_by_ids',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(GroupSchema))) },
          },
          description: 'The groups.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Retrieve multiple groups',
      tags: ['groups'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ group_ids: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/subscribe',
    describeRoute({
      description:
        "Request membership to one or more groups. <br /><br /> NOTE: Any group with a has_questions field set to true will also require answers to the groups' new member questionnaire to be submitted.  Groups waiting for answers will have their membership field set to 'pending-questions'.  And the questionnaire that needs to be answered can be found in the membership.questionnaire field of the group after a subscribe request is made to that group.\n",
      operationId: 'join_groups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    groups: Type.Optional(
                      Type.Array(GroupSchema, {
                        description:
                          "Updated data about the groups and the current users' membership to each group.",
                      }),
                    ),
                    over_group_limit: Type.Optional(
                      Type.Boolean({
                        description:
                          "When this is true, it means that some of the membership requests weren't processed in order to keep the user from going over the 12 group limit (the membership field of the groups can be used to determine which requests were processed).\n",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The groups with updated membership data.',
        },
        '400': { description: 'Missing or invalid parameters.' },
        '404': { description: 'Group not found.' },
      },
      summary: 'Join groups',
      tags: ['groups'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          group_ids: Type.String({
            description: 'A comma separated list of the IDs of the groups to join.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id',
    describeRoute({
      operationId: 'get_group',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: 'The group.',
        },
        '404': { description: 'Group not found.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Retrieve a group',
      tags: ['groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ group_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:group_id/answers',
    describeRoute({
      description:
        'Submits answers to a groups\' membership questionnaire. <br /><br /> The request body should be a JSON object mapping each question from the group membership.questionnaire.questions field to an answer (eg. {"Where do you live?": "New York City"} ). All questions are required so no null or empty string answers are allowed.\n',
      operationId: 'submit_answers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: 'The updated group.',
        },
        '400': {
          description:
            "Missing or invalid answers or questions were already answered or questions don't need to be answered.",
        },
        '404': { description: 'Group not found.' },
      },
      summary: 'Submit group answers',
      tags: ['groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ group_id: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:group_id/contact',
    describeRoute({
      operationId: 'contact_moderators',
      responses: {
        '200': { description: 'Message was sent to moderators.' },
        '400': { description: 'Missing or invalid parameters.' },
        '404': { description: 'Group not found.' },
      },
      summary: 'Contact group moderators',
      tags: ['groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ group_id: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          message: Type.String({ description: 'The body of the message.' }),
          subject: Type.String({ description: 'The subject of the message.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:group_id/unsubscribe',
    describeRoute({
      operationId: 'leave_group',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: "Updated data about the group and the current users' membership.",
        },
        '400': {
          description: 'The current user is not an active or pending member of the given group.',
        },
        '404': { description: 'Group not found.' },
      },
      summary: 'Leave a group',
      tags: ['groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ group_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
