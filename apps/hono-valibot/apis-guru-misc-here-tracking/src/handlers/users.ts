import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersHandler = new Hono()
  .get(
    '/users/v2/devices',
    sValidator(
      'query',
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        pageToken: v.optional(v.string()),
        count: v.pipe(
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/v2/health', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/v2/login',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The email address of the user'),
          ),
          password: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The password of the user'),
          ),
          realm: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('A case-insensitive requested realm ID'),
            ),
          ),
        }),
        v.description(
          "An object containing user's email address, password and (optionally) requested realm ID.",
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/v2/refresh',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          accessToken: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The access token obtained in a previous login'),
          ),
          refreshToken: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The refresh token obtained in a previous login'),
          ),
        }),
        v.description('An object containing an accessToken and a refreshToken'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/v2/tokenExchange',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          accessToken: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('HERE Account user access token, obtained from login endpoint.'),
          ),
          scope: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
            ),
          ),
        }),
        v.description(
          'An object containing user access token and requested scope of the access token.',
        ),
        v.metadata({
          examples: [
            {
              accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
              scope: 'hrn:here:authorization::myrealm:project/my-project-0000',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/v2/version', (c) => { throw new Error('Not implemented') })
