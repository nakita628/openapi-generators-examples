import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'end_index?': type('number.integer').describe(
                    'The index of the last group being returned (an integer between start_index and num_groups).',
                  ),
                  'groups?': type(GroupSchema).array(),
                  'num_groups?': type('number.integer').describe(
                    'The total number of groups available.',
                  ),
                  'num_pages?': type('number.integer').describe(
                    'The total number of pages available.',
                  ),
                  'page?': type('number.integer').describe(
                    'The page number of the groups being returned.',
                  ),
                  'per_page?': type('number.integer').describe(
                    'The number of groups being returned per page.',
                  ),
                  'start_index?': type('number.integer').describe(
                    'The index of the first group being returned (an integer between 1 and num_groups).',
                  ),
                }),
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
      type({
        'name?': 'string',
        'latitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'longitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'distance?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 150'),
        'country?': 'string',
        'region?': 'string',
        'postal_code?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/multiple',
    describeRoute({
      operationId: 'get_groups_by_ids',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(GroupSchema).array()) } },
          description: 'The groups.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Retrieve multiple groups',
      tags: ['groups'],
    }),
    validator('query', type({ group_ids: 'string' })),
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
                type({
                  'groups?': type(GroupSchema)
                    .array()
                    .describe(
                      "Updated data about the groups and the current users' membership to each group.",
                    ),
                  'over_group_limit?': type('boolean').describe(
                    "When this is true, it means that some of the membership requests weren't processed in order to keep the user from going over the 12 group limit (the membership field of the groups can be used to determine which requests were processed).\n",
                  ),
                }),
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
      type({
        group_ids: type('string').describe(
          'A comma separated list of the IDs of the groups to join.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id',
    describeRoute({
      operationId: 'get_group',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: 'The group.',
        },
        '404': { description: 'Group not found.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Retrieve a group',
      tags: ['groups'],
    }),
    validator('param', type({ group_id: 'string' })),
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
          content: { 'application/json': { schema: resolver(GroupSchema) } },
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
    validator('param', type({ group_id: 'string' })),
    validator('json', type({ '[string]': 'string' })),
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
    validator('param', type({ group_id: 'string' })),
    validator(
      'form',
      type({
        message: type('string').describe('The body of the message.'),
        subject: type('string').describe('The subject of the message.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:group_id/unsubscribe',
    describeRoute({
      operationId: 'leave_group',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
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
    validator('param', type({ group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
