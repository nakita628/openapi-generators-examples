import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    end_index: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The index of the last group being returned (an integer between start_index and num_groups).',
                      ),
                    ),
                    groups: v.array(GroupSchema),
                    num_groups: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of groups available.'),
                    ),
                    num_pages: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of pages available.'),
                    ),
                    page: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The page number of the groups being returned.'),
                    ),
                    per_page: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of groups being returned per page.'),
                    ),
                    start_index: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The index of the first group being returned (an integer between 1 and num_groups).',
                      ),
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
      v.object({
        name: v.optional(v.string()),
        latitude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        longitude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        distance: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(150),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        country: v.optional(v.string()),
        region: v.optional(v.string()),
        postal_code: v.optional(v.string()),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(GroupSchema)) } },
          description: 'The groups.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Retrieve multiple groups',
      tags: ['groups'],
    }),
    validator('query', v.object({ group_ids: v.string() })),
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
                v.partial(
                  v.object({
                    groups: v.pipe(
                      v.array(GroupSchema),
                      v.description(
                        "Updated data about the groups and the current users' membership to each group.",
                      ),
                    ),
                    over_group_limit: v.pipe(
                      v.boolean(),
                      v.description(
                        "When this is true, it means that some of the membership requests weren't processed in order to keep the user from going over the 12 group limit (the membership field of the groups can be used to determine which requests were processed).\n",
                      ),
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
      v.object({
        group_ids: v.pipe(
          v.string(),
          v.description('A comma separated list of the IDs of the groups to join.'),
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
    validator('param', v.object({ group_id: v.string() })),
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
    validator('param', v.object({ group_id: v.string() })),
    validator('json', v.record(v.string(), v.string())),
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
    validator('param', v.object({ group_id: v.string() })),
    validator(
      'form',
      v.object({
        message: v.pipe(v.string(), v.description('The body of the message.')),
        subject: v.pipe(v.string(), v.description('The subject of the message.')),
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
    validator('param', v.object({ group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
