import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono()
  .get(
    '/users/v2/devices',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/v2/health', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/v2/login',
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z
        .object({
          email: z.string().min(1).meta({ description: 'The email address of the user' }),
          password: z.string().min(1).meta({ description: 'The password of the user' }),
          realm: z
            .string()
            .min(1)
            .meta({ description: 'A case-insensitive requested realm ID' })
            .exactOptional(),
        })
        .meta({
          description:
            "An object containing user's email address, password and (optionally) requested realm ID.",
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/v2/refresh',
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z
        .object({
          accessToken: z
            .string()
            .min(1)
            .meta({ description: 'The access token obtained in a previous login' }),
          refreshToken: z
            .string()
            .min(1)
            .meta({ description: 'The refresh token obtained in a previous login' }),
        })
        .meta({ description: 'An object containing an accessToken and a refreshToken' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/v2/tokenExchange',
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z
        .object({
          accessToken: z
            .string()
            .min(1)
            .meta({ description: 'HERE Account user access token, obtained from login endpoint.' }),
          scope: z
            .string()
            .min(1)
            .meta({
              description:
                'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
            }),
        })
        .meta({
          description:
            'An object containing user access token and requested scope of the access token.',
          examples: [
            {
              accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
              scope: 'hrn:here:authorization::myrealm:project/my-project-0000',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/v2/version', (c) => { throw new Error('Not implemented') })
