import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorResponseContentSchema,
  StringItemsWrapperSchema,
  UpdatePasswordInfoSchema,
  UserDutyInfoSchema,
  UserImageSchema,
  UserInfoSchema,
  UserProfileSchema,
  UserSetupProgressSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description:
        'Returns a list of user objects with details such as their email address and duty information. Only users who\r\nare part of your team will be returned.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(UserInfoSchema)) },
            'text/json': { schema: resolver(v.array(UserInfoSchema)) },
            'text/plain': { schema: resolver(v.array(UserInfoSchema)) },
          },
          description: 'User could be successfully identified.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required authentifaction info could not be found in the request/claims.',
        },
        '403': { description: "You're not allowed to request the users with their information." },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required entities could not be found in the database.',
        },
      },
      summary: 'Get all Users',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId',
    describeRoute({
      description:
        'Returns a user object with details such as his email address and duty information.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserInfoSchema) },
            'text/json': { schema: resolver(UserInfoSchema) },
            'text/plain': { schema: resolver(UserInfoSchema) },
          },
          description: 'User could be successfully identified.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required authentifaction info could not be found in the request/claims.',
        },
        '403': { description: "You're not allowed to request that user's information." },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required entities could not be found in the database.',
        },
      },
      summary: 'Get User by Id',
      tags: ['Users'],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/changePassword',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Updates the password of a user',
      tags: ['Users'],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator('json', UpdatePasswordInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/checkPermissions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserImageSchema) },
            'text/json': { schema: resolver(UserImageSchema) },
            'text/plain': { schema: resolver(UserImageSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Checks if a user has the provided permission.',
      tags: ['Users'],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator('json', StringItemsWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/dutyStatus',
    describeRoute({
      description: 'Returns a object with duty information.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserDutyInfoSchema) },
            'text/json': { schema: resolver(UserDutyInfoSchema) },
            'text/plain': { schema: resolver(UserDutyInfoSchema) },
          },
          description: 'Duty successfully loaded.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required authentifaction info could not be found in the request/claims.',
        },
        '403': { description: "You're not allowed to request that duty information." },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required entities could not be found in the database.',
        },
      },
      summary: 'Get duty status by user Id',
      tags: ['Users'],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/image',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserImageSchema) },
            'text/json': { schema: resolver(UserImageSchema) },
            'text/plain': { schema: resolver(UserImageSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
      },
      tags: ['Users'],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          height: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          width: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/image',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '204': { description: 'The image was successfully uploaded.' },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description:
            "Either a passed parameter was either empty/null or the request's multipart does not contain a\r\nfile.",
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'User is not allowed to upoload an image for the specified user.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: "Either the user was not found or they aren't activated yet.",
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Uploaded a profile image for a specified user.',
      tags: ['Users'],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/profile',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserInfoSchema) },
            'text/json': { schema: resolver(UserInfoSchema) },
            'text/plain': { schema: resolver(UserInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Forbidden',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Updates user profile of an user',
      tags: ['Users'],
    }),
    validator('param', v.object({ userId: v.string() })),
    validator('json', UserProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/punchIn',
    describeRoute({
      description: 'The specified user will be punched in to duty.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserDutyInfoSchema) },
            'text/json': { schema: resolver(UserDutyInfoSchema) },
            'text/plain': { schema: resolver(UserDutyInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'The user tried to change the punch in a different user.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required entities could not be found in the database.',
        },
      },
      summary: 'Punch User in',
      tags: ['Users'],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/punchInAsManager',
    describeRoute({
      description: 'The specified user will be punched in to duty as a manager.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserDutyInfoSchema) },
            'text/json': { schema: resolver(UserDutyInfoSchema) },
            'text/plain': { schema: resolver(UserDutyInfoSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'The user tried to change the punch in a different user.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required entities could not be found in the database.',
        },
      },
      summary: 'Punch User in as Manager',
      tags: ['Users'],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/punchOut',
    describeRoute({
      description: 'The specified user will be punched out from duty.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserDutyInfoSchema) },
            'text/json': { schema: resolver(UserDutyInfoSchema) },
            'text/plain': { schema: resolver(UserDutyInfoSchema) },
          },
          description: 'The user was punched out successfully.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description:
            'Required authentifaction information could not be found in the request/claims.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'The requesting user tried to punch out someone else, which is not allowed.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'The desired user was not found by passed id.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description:
            'The desired user was not punched out because it would violate  the minumum on-duty members setting\r\nfrom the team.',
        },
      },
      summary: 'Punch User out',
      tags: ['Users'],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/setupProgress',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserSetupProgressSchema) },
            'text/json': { schema: resolver(UserSetupProgressSchema) },
            'text/plain': { schema: resolver(UserSetupProgressSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Gets setup progress of a specific user.',
      tags: ['Users'],
    }),
    validator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
