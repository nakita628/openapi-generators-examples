import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CalendarHeatmapResponseDtoSchema,
  CalendarHeatmapTypeSchema,
  CreateProfileImageDtoSchema,
  CreateProfileImageResponseDtoSchema,
  LicenseKeyDtoSchema,
  OnboardingDtoSchema,
  OnboardingResponseDtoSchema,
  UserAdminResponseDtoSchema,
  UserLicenseSchema,
  UserPreferencesResponseDtoSchema,
  UserPreferencesUpdateDtoSchema,
  UserResponseDtoSchema,
  UserUpdateMeDtoSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description: 'Retrieve a list of all users on the server.',
      operationId: 'searchUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get all users',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    describeRoute({
      description: 'Retrieve information about the user making the API request.',
      operationId: 'getMyUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserAdminResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get current user',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/me',
    describeRoute({
      description: 'Update the current user making the API request.',
      operationId: 'updateMyUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserAdminResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update current user',
      tags: ['Users'],
    }),
    validator('json', toStandardSchemaV1(UserUpdateMeDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/calendar-heatmap',
    describeRoute({
      description: 'Retrieve activity counts for a specified period, in a calendar heatmap format.',
      operationId: 'getMyCalendarHeatmap',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CalendarHeatmapResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve calendar heatmap activity',
      tags: ['Users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Type.String({
              format: 'date',
              pattern:
                '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))$',
              examples: ['2024-01-01'],
            }),
          ),
          to: Type.Optional(
            Type.String({
              format: 'date',
              pattern:
                '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))$',
              examples: ['2024-01-01'],
            }),
          ),
          type: Type.Optional(Type.Intersect([CalendarHeatmapTypeSchema], { default: 'Upload' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/license',
    describeRoute({
      description:
        'Retrieve information about whether the current user has a registered product key.',
      operationId: 'getUserLicense',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserLicenseSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve user product key',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/me/license',
    describeRoute({
      description: 'Register a product key for the current user.',
      operationId: 'setUserLicense',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserLicenseSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Set user product key',
      tags: ['Users'],
    }),
    validator('json', toStandardSchemaV1(LicenseKeyDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/license',
    describeRoute({
      description: 'Delete the registered product key for the current user.',
      operationId: 'deleteUserLicense',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete user product key',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/onboarding',
    describeRoute({
      description: 'Retrieve the onboarding status of the current user.',
      operationId: 'getUserOnboarding',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OnboardingResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve user onboarding',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/me/onboarding',
    describeRoute({
      description: 'Update the onboarding status of the current user.',
      operationId: 'setUserOnboarding',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OnboardingResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update user onboarding',
      tags: ['Users'],
    }),
    validator('json', toStandardSchemaV1(OnboardingDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/onboarding',
    describeRoute({
      description: 'Delete the onboarding status of the current user.',
      operationId: 'deleteUserOnboarding',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete user onboarding',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/preferences',
    describeRoute({
      description: 'Retrieve the preferences for the current user.',
      operationId: 'getMyPreferences',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserPreferencesResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get my preferences',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/me/preferences',
    describeRoute({
      description: 'Update the preferences of the current user.',
      operationId: 'updateMyPreferences',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserPreferencesResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update my preferences',
      tags: ['Users'],
    }),
    validator('json', toStandardSchemaV1(UserPreferencesUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/profile-image',
    describeRoute({
      description: 'Upload and set a new profile image for the current user.',
      operationId: 'createProfileImage',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateProfileImageResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create user profile image',
      tags: ['Users'],
    }),
    validator('form', toStandardSchemaV1(CreateProfileImageDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/profile-image',
    describeRoute({
      description: 'Delete the profile image of the current user.',
      operationId: 'deleteProfileImage',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete user profile image',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    describeRoute({
      description: 'Retrieve a specific user by their ID.',
      operationId: 'getUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve a user',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/profile-image',
    describeRoute({
      description: 'Retrieve the profile image file for a user.',
      operationId: 'getProfileImage',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve user profile image',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
