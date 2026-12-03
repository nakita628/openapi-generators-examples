import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StorySchema } from '../components'

export const storiesHandler = new Hono()
  .get(
    '/stories',
    describeRoute({
      operationId: 'get_stories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ stories: z.array(StorySchema).exactOptional() })),
            },
          },
          description: 'The stories and paging data.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'List stories',
      tags: ['stories'],
    }),
    validator(
      'query',
      z.object({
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
            z.number().int().min(1).max(50),
          )
          .default(20)
          .exactOptional(),
        sort_by: z.string().default('date').exactOptional(),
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
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stories',
    describeRoute({
      operationId: 'submit_story',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StorySchema) } },
          description: 'The new story.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      summary: 'Submit a story',
      tags: ['stories'],
    }),
    validator(
      'form',
      z.object({
        content: z.string().meta({ description: 'The content of the story.' }),
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({
            description:
              'Client device pixel ratio used to determine thumbnail size (default 1.0).',
          })
          .exactOptional(),
        photo_ids: z
          .string()
          .meta({
            description:
              'A comma separated list of the IDs of the photos that should be attached to this story.',
          })
          .exactOptional(),
        sharing: z
          .string()
          .meta({
            description:
              'Must be set to one of the following two options: public, members <br /><br /> When sharing is set to public, anyone will be able to view the story. When sharing is set to members, only other members will be able to view the story.\n',
          }),
        title: z.string().max(80).meta({ description: 'The title of the story.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stories/:story_id',
    describeRoute({
      operationId: 'get_story',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StorySchema) } },
          description: 'The story.',
        },
        '403': { description: 'Story is only visible to members.' },
        '404': { description: 'Story not found.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Retrieve a story',
      tags: ['stories'],
    }),
    validator('param', z.object({ story_id: z.string() })),
    validator(
      'query',
      z.object({
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stories/:story_id/like',
    describeRoute({
      operationId: 'like_story',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StorySchema) } },
          description: 'The updated story.',
        },
        '404': { description: 'Story not found.' },
      },
      summary: 'Like a story',
      tags: ['stories'],
    }),
    validator('param', z.object({ story_id: z.string() })),
    validator(
      'query',
      z.object({
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stories/:story_id/unlike',
    describeRoute({
      operationId: 'unlike_story',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StorySchema) } },
          description: 'The updated story.',
        },
        '404': { description: 'Story not found.' },
      },
      summary: 'Unlike a story',
      tags: ['stories'],
    }),
    validator('param', z.object({ story_id: z.string() })),
    validator(
      'query',
      z.object({
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stories/:story_id/viewed',
    describeRoute({
      description:
        'Records every time a user views the full story (and not just a preview or snippet),',
      operationId: 'viewed_story',
      responses: {
        '200': { description: 'Story view was recorded.' },
        '404': { description: 'Story not found.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Record story viewed',
      tags: ['stories'],
    }),
    validator('param', z.object({ story_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
