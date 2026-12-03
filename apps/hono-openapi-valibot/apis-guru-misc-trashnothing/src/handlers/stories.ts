import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.partial(v.object({ stories: v.array(StorySchema) }))),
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
      v.object({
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
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        sort_by: v.optional(v.string(), 'date'),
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
        device_pixel_ratio: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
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
      v.object({
        content: v.pipe(v.string(), v.description('The content of the story.')),
        device_pixel_ratio: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.description(
            'Client device pixel ratio used to determine thumbnail size (default 1.0).',
          ),
          v.metadata({ default: 1 }),
        ),
        photo_ids: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma separated list of the IDs of the photos that should be attached to this story.',
            ),
          ),
        ),
        sharing: v.pipe(
          v.string(),
          v.description(
            'Must be set to one of the following two options: public, members <br /><br /> When sharing is set to public, anyone will be able to view the story. When sharing is set to members, only other members will be able to view the story.\n',
          ),
        ),
        title: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(80)),
          v.description('The title of the story.'),
        ),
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
    validator('param', v.object({ story_id: v.string() })),
    validator(
      'query',
      v.object({
        device_pixel_ratio: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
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
    validator('param', v.object({ story_id: v.string() })),
    validator(
      'query',
      v.object({
        device_pixel_ratio: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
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
    validator('param', v.object({ story_id: v.string() })),
    validator(
      'query',
      v.object({
        device_pixel_ratio: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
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
    validator('param', v.object({ story_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
