import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const usersHandler = new Hono()
  .get(
    '/users/v2/devices',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
        pageToken: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/v2/health', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/v2/login',
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          email: Type.String({ minLength: 1, description: 'The email address of the user' }),
          password: Type.String({ minLength: 1, description: 'The password of the user' }),
          realm: Type.Optional(
            Type.String({ minLength: 1, description: 'A case-insensitive requested realm ID' }),
          ),
        },
        {
          description:
            "An object containing user's email address, password and (optionally) requested realm ID.",
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/v2/refresh',
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          accessToken: Type.String({
            minLength: 1,
            description: 'The access token obtained in a previous login',
          }),
          refreshToken: Type.String({
            minLength: 1,
            description: 'The refresh token obtained in a previous login',
          }),
        },
        { description: 'An object containing an accessToken and a refreshToken' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/v2/tokenExchange',
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          accessToken: Type.String({
            minLength: 1,
            description: 'HERE Account user access token, obtained from login endpoint.',
          }),
          scope: Type.String({
            minLength: 1,
            description:
              'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
          }),
        },
        {
          description:
            'An object containing user access token and requested scope of the access token.',
          examples: [
            {
              accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
              scope: 'hrn:here:authorization::myrealm:project/my-project-0000',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/v2/version', (c) => { throw new Error('Not implemented') })
