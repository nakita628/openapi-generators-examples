import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { GroupSchema } from '../components'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    end_index: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The index of the last group being returned (an integer between start_index and num_groups).',
                      }),
                    ),
                    groups: Schema.optionalKey(Schema.Array(GroupSchema)),
                    num_groups: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of groups available.',
                      }),
                    ),
                    num_pages: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of pages available.',
                      }),
                    ),
                    page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The page number of the groups being returned.',
                      }),
                    ),
                    per_page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of groups being returned per page.',
                      }),
                    ),
                    start_index: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          distance: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(150))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          country: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          postal_code: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GroupSchema))),
            },
          },
          description: 'The groups.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Retrieve multiple groups',
      tags: ['groups'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ group_ids: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    groups: Schema.optionalKey(
                      Schema.Array(GroupSchema).annotate({
                        description:
                          "Updated data about the groups and the current users' membership to each group.",
                      }),
                    ),
                    over_group_limit: Schema.optionalKey(
                      Schema.Boolean.annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_ids: Schema.String.annotate({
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupSchema)) },
          },
          description: 'The group.',
        },
        '404': { description: 'Group not found.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Retrieve a group',
      tags: ['groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupSchema)) },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.String.annotate({ description: 'The body of the message.' }),
          subject: Schema.String.annotate({ description: 'The subject of the message.' }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupSchema)) },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
