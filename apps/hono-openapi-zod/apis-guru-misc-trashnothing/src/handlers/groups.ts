import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  end_index: z
                    .int()
                    .meta({
                      description:
                        'The index of the last group being returned (an integer between start_index and num_groups).',
                    })
                    .exactOptional(),
                  groups: z.array(GroupSchema).exactOptional(),
                  num_groups: z
                    .int()
                    .meta({ description: 'The total number of groups available.' })
                    .exactOptional(),
                  num_pages: z
                    .int()
                    .meta({ description: 'The total number of pages available.' })
                    .exactOptional(),
                  page: z
                    .int()
                    .meta({ description: 'The page number of the groups being returned.' })
                    .exactOptional(),
                  per_page: z
                    .int()
                    .meta({ description: 'The number of groups being returned per page.' })
                    .exactOptional(),
                  start_index: z
                    .int()
                    .meta({
                      description:
                        'The index of the first group being returned (an integer between 1 and num_groups).',
                    })
                    .exactOptional(),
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
      z.object({
        name: z.string().exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        distance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(150),
          )
          .default(100)
          .exactOptional(),
        country: z.string().exactOptional(),
        region: z.string().exactOptional(),
        postal_code: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(GroupSchema)) } },
          description: 'The groups.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Retrieve multiple groups',
      tags: ['groups'],
    }),
    validator('query', z.object({ group_ids: z.string() })),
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
                z.object({
                  groups: z
                    .array(GroupSchema)
                    .meta({
                      description:
                        "Updated data about the groups and the current users' membership to each group.",
                    })
                    .exactOptional(),
                  over_group_limit: z
                    .boolean()
                    .meta({
                      description:
                        "When this is true, it means that some of the membership requests weren't processed in order to keep the user from going over the 12 group limit (the membership field of the groups can be used to determine which requests were processed).\n",
                    })
                    .exactOptional(),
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
      z.object({
        group_ids: z
          .string()
          .meta({ description: 'A comma separated list of the IDs of the groups to join.' }),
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
    validator('param', z.object({ group_id: z.string() })),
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
    validator('param', z.object({ group_id: z.string() })),
    validator('json', z.record(z.string(), z.string())),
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
    validator('param', z.object({ group_id: z.string() })),
    validator(
      'form',
      z.object({
        message: z.string().meta({ description: 'The body of the message.' }),
        subject: z.string().meta({ description: 'The subject of the message.' }),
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
    validator('param', z.object({ group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
