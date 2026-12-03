import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type({ 'stories?': type(StorySchema).array() })),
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
      type({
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
          .to('number.integer >= 1 & number.integer <= 50'),
        'sort_by?': 'string',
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
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
      type({
        content: type('string').describe('The content of the story.'),
        'device_pixel_ratio?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Client device pixel ratio used to determine thumbnail size (default 1.0).'),
        'photo_ids?': type('string').describe(
          'A comma separated list of the IDs of the photos that should be attached to this story.',
        ),
        sharing: type('string').describe(
          'Must be set to one of the following two options: public, members <br /><br /> When sharing is set to public, anyone will be able to view the story. When sharing is set to members, only other members will be able to view the story.\n',
        ),
        title: type('string')
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
          .describe('The title of the story.'),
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
    validator('param', type({ story_id: 'string' })),
    validator(
      'query',
      type({
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
    validator('param', type({ story_id: 'string' })),
    validator(
      'query',
      type({
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
    validator('param', type({ story_id: 'string' })),
    validator(
      'query',
      type({
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
    validator('param', type({ story_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
