import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AuthenticateUserByNameSchema,
  AuthenticationResultSchema,
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  CreateUserByNameSchema,
  ForgotPasswordDtoSchema,
  ForgotPasswordResultSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  LocationTypeSchema,
  PinRedeemResultSchema,
  PlayMethodSchema,
  ProblemDetailsSchema,
  QuickConnectDtoSchema,
  RepeatModeSchema,
  SeriesStatusSchema,
  SpecialViewOptionDtoSchema,
  UpdateUserEasyPasswordSchema,
  UpdateUserPasswordSchema,
  UserConfigurationSchema,
  UserDtoSchema,
  UserItemDataDtoSchema,
  UserPolicySchema,
  VideoTypeSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/Users',
    describeRoute({
      operationId: 'GetUsers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(UserDtoSchema)) },
            'application/json; profile="CamelCase"': { schema: resolver(z.array(UserDtoSchema)) },
            'application/json; profile="PascalCase"': { schema: resolver(z.array(UserDtoSchema)) },
          },
          description: 'Users returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a list of users.',
      tags: ['User'],
    }),
    validator(
      'query',
      z.object({
        isHidden: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by IsHidden=true or false.' }),
          )
          .exactOptional(),
        isDisabled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by IsDisabled=true or false.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/AuthenticateByName',
    describeRoute({
      operationId: 'AuthenticateUserByName',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AuthenticationResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(AuthenticationResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(AuthenticationResultSchema),
            },
          },
          description: 'User authenticated.',
        },
      },
      summary: 'Authenticates a user by name.',
      tags: ['User'],
    }),
    validator('json', AuthenticateUserByNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/AuthenticateWithQuickConnect',
    describeRoute({
      operationId: 'AuthenticateWithQuickConnect',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AuthenticationResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(AuthenticationResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(AuthenticationResultSchema),
            },
          },
          description: 'User authenticated.',
        },
        '400': { description: 'Missing token.' },
      },
      summary: 'Authenticates a user with quick connect.',
      tags: ['User'],
    }),
    validator('json', QuickConnectDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/ForgotPassword',
    describeRoute({
      operationId: 'ForgotPassword',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ForgotPasswordResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(ForgotPasswordResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(ForgotPasswordResultSchema),
            },
          },
          description: 'Password reset process started.',
        },
      },
      summary: 'Initiates the forgot password process for a local user.',
      tags: ['User'],
    }),
    validator('json', ForgotPasswordDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/ForgotPassword/Pin',
    describeRoute({
      operationId: 'ForgotPasswordPin',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PinRedeemResultSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(PinRedeemResultSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(PinRedeemResultSchema) },
          },
          description: 'Pin reset process started.',
        },
      },
      summary: 'Redeems a forgot password pin.',
      tags: ['User'],
    }),
    validator('json', z.string().nullable().meta({ description: 'The pin.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/Me',
    describeRoute({
      operationId: 'GetCurrentUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(UserDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(UserDtoSchema) },
          },
          description: 'User returned.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Token is not owned by a user.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets the user based on auth token.',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/New',
    describeRoute({
      operationId: 'CreateUserByName',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(UserDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(UserDtoSchema) },
          },
          description: 'User created.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Creates a user.',
      tags: ['User'],
    }),
    validator('json', CreateUserByNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/Public',
    describeRoute({
      operationId: 'GetPublicUsers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(UserDtoSchema)) },
            'application/json; profile="CamelCase"': { schema: resolver(z.array(UserDtoSchema)) },
            'application/json; profile="PascalCase"': { schema: resolver(z.array(UserDtoSchema)) },
          },
          description: 'Public users returned.',
        },
      },
      summary: 'Gets a list of publicly visible users for display on a login screen.',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId',
    describeRoute({
      operationId: 'GetUserById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(UserDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(UserDtoSchema) },
          },
          description: 'User returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a user by Id.',
      tags: ['User'],
    }),
    validator('param', z.object({ userId: z.uuid().meta({ description: 'The user id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId',
    describeRoute({
      operationId: 'UpdateUser',
      responses: {
        '204': { description: 'User updated.' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User information was not supplied.',
        },
        '401': { description: 'Unauthorized' },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User update forbidden.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Updates a user.',
      tags: ['User'],
    }),
    validator('param', z.object({ userId: z.uuid().meta({ description: 'The user id.' }) })),
    validator('json', UserDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Users/:userId',
    describeRoute({
      operationId: 'DeleteUser',
      responses: {
        '204': { description: 'User deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Deletes a user.',
      tags: ['User'],
    }),
    validator('param', z.object({ userId: z.uuid().meta({ description: 'The user id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId/Authenticate',
    describeRoute({
      operationId: 'AuthenticateUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AuthenticationResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(AuthenticationResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(AuthenticationResultSchema),
            },
          },
          description: 'User authenticated.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Sha1-hashed password only is not allowed.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User not found.',
        },
      },
      summary: 'Authenticates a user.',
      tags: ['User'],
    }),
    validator('param', z.object({ userId: z.uuid().meta({ description: 'The user id.' }) })),
    validator(
      'query',
      z.object({
        pw: z.string().meta({ description: 'The password as plain text.' }),
        password: z
          .string()
          .nullable()
          .meta({ description: 'The password sha1-hash.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId/Configuration',
    describeRoute({
      operationId: 'UpdateUserConfiguration',
      responses: {
        '204': { description: 'User configuration updated.' },
        '401': { description: 'Unauthorized' },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User configuration update forbidden.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Updates a user configuration.',
      tags: ['User'],
    }),
    validator('param', z.object({ userId: z.uuid().meta({ description: 'The user id.' }) })),
    validator('json', UserConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId/EasyPassword',
    describeRoute({
      operationId: 'UpdateUserEasyPassword',
      responses: {
        '204': { description: 'Password successfully reset.' },
        '401': { description: 'Unauthorized' },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User is not allowed to update the password.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: "Updates a user's easy password.",
      tags: ['User'],
    }),
    validator('param', z.object({ userId: z.uuid().meta({ description: 'The user id.' }) })),
    validator('json', UpdateUserEasyPasswordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId/FavoriteItems/:itemId',
    describeRoute({
      operationId: 'MarkFavoriteItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserItemDataDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(UserItemDataDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(UserItemDataDtoSchema) },
          },
          description: 'Item marked as favorite.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Marks an item as a favorite.',
      tags: ['UserLibrary'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Users/:userId/FavoriteItems/:itemId',
    describeRoute({
      operationId: 'UnmarkFavoriteItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserItemDataDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(UserItemDataDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(UserItemDataDtoSchema) },
          },
          description: 'Item unmarked as favorite.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Unmarks item as a favorite.',
      tags: ['UserLibrary'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId/GroupingOptions',
    describeRoute({
      operationId: 'GetGroupingOptions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(SpecialViewOptionDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(SpecialViewOptionDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(SpecialViewOptionDtoSchema)),
            },
          },
          description: 'User view grouping options returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User not found.',
        },
      },
      summary: 'Get user view grouping options.',
      tags: ['UserViews'],
    }),
    validator('param', z.object({ userId: z.uuid().meta({ description: 'User id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId/Images/:imageType',
    describeRoute({
      operationId: 'GetUserImage',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      summary: 'Get user profile image.',
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({ userId: z.uuid().meta({ description: 'User id.' }), imageType: ImageTypeSchema }),
    ),
    validator(
      'query',
      z.object({
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
        imageIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Image index.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId/Images/:imageType',
    describeRoute({
      operationId: 'PostUserImage',
      responses: {
        '204': { description: 'Image updated.' },
        '401': { description: 'Unauthorized' },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User does not have permission to delete the image.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Sets the user image.',
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({ userId: z.uuid().meta({ description: 'User Id.' }), imageType: ImageTypeSchema }),
    ),
    validator(
      'query',
      z.object({
        index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: '(Unused) Image index.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Users/:userId/Images/:imageType',
    describeRoute({
      operationId: 'DeleteUserImage',
      responses: {
        '204': { description: 'Image deleted.' },
        '401': { description: 'Unauthorized' },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User does not have permission to delete the image.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: "Delete the user's image.",
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({ userId: z.uuid().meta({ description: 'User Id.' }), imageType: ImageTypeSchema }),
    ),
    validator(
      'query',
      z.object({
        index: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: '(Unused) Image index.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Users/:userId/Images/:imageType',
    describeRoute({
      operationId: 'HeadUserImage',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      summary: 'Get user profile image.',
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({ userId: z.uuid().meta({ description: 'User id.' }), imageType: ImageTypeSchema }),
    ),
    validator(
      'query',
      z.object({
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
        imageIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Image index.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId/Images/:imageType/:imageIndex',
    describeRoute({
      operationId: 'GetUserImageByIndex',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      summary: 'Get user profile image.',
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Image index.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Users/:userId/Images/:imageType/:imageIndex',
    describeRoute({
      operationId: 'HeadUserImageByIndex',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      summary: 'Get user profile image.',
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Image index.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId/Images/:imageType/:index',
    describeRoute({
      operationId: 'PostUserImageByIndex',
      responses: {
        '204': { description: 'Image updated.' },
        '401': { description: 'Unauthorized' },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User does not have permission to delete the image.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Sets the user image.',
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User Id.' }),
        imageType: ImageTypeSchema,
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: '(Unused) Image index.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Users/:userId/Images/:imageType/:index',
    describeRoute({
      operationId: 'DeleteUserImageByIndex',
      responses: {
        '204': { description: 'Image deleted.' },
        '401': { description: 'Unauthorized' },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User does not have permission to delete the image.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: "Delete the user's image.",
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User Id.' }),
        imageType: ImageTypeSchema,
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: '(Unused) Image index.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId/Items',
    describeRoute({
      operationId: 'GetItemsByUserId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets items based on a query.',
      tags: ['Items'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'The user id supplied as query parameter.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        maxOfficialRating: z
          .string()
          .nullable()
          .meta({
            description: 'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).',
          })
          .exactOptional(),
        hasThemeSong: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with theme songs.' }),
          )
          .exactOptional(),
        hasThemeVideo: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with theme videos.' }),
          )
          .exactOptional(),
        hasSubtitles: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with subtitles.' }),
          )
          .exactOptional(),
        hasSpecialFeature: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with special features.' }),
          )
          .exactOptional(),
        hasTrailer: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items with trailers.' }),
          )
          .exactOptional(),
        adjacentTo: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
          .exactOptional(),
        parentIndexNumber: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional filter by parent index number.' }),
          )
          .exactOptional(),
        hasParentalRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional filter by items that have or do not have a parental rating.',
              }),
          )
          .exactOptional(),
        isHd: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are HD or not.' }),
          )
          .exactOptional(),
        is4K: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are 4K or not.' }),
          )
          .exactOptional(),
        locationTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LocationTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        excludeLocationTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LocationTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        isMissing: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are missing episodes or not.' }),
          )
          .exactOptional(),
        isUnaired: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are unaired episodes or not.' }),
          )
          .exactOptional(),
        minCommunityRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional filter by minimum community rating.' }),
          )
          .exactOptional(),
        minCriticRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional filter by minimum critic rating.' }),
          )
          .exactOptional(),
        minPremiereDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum premiere date. Format = ISO.' })
          .exactOptional(),
        minDateLastSaved: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum last saved date. Format = ISO.' })
          .exactOptional(),
        minDateLastSavedForUser: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Optional. The minimum last saved date for the current user. Format = ISO.',
          })
          .exactOptional(),
        maxPremiereDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The maximum premiere date. Format = ISO.' })
          .exactOptional(),
        hasOverview: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have an overview or not.' }),
          )
          .exactOptional(),
        hasImdbId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have an imdb id or not.' }),
          )
          .exactOptional(),
        hasTmdbId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have a tmdb id or not.' }),
          )
          .exactOptional(),
        hasTvdbId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have a tvdb id or not.' }),
          )
          .exactOptional(),
        excludeItemIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered by exxcluding item ids. This allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        recursive: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'When searching within folders, this determines whether or not the search will be recursive. true/false.',
              }),
          )
          .exactOptional(),
        searchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter based on a search term.' })
          .exactOptional(),
        sortOrder: z
          .string()
          .nullable()
          .meta({ description: 'Sort Order - Ascending,Descending.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimeted. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
              }),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFilterSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional filters to apply. This allows multiple, comma delimeted. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
              }),
          )
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional filter by items that are marked as favorite, or not.',
              }),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description: 'Optional filter by MediaType. Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        imageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        sortBy: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify one or more sort orders, comma delimeted. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
          })
          .exactOptional(),
        isPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are played, or not.' }),
          )
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        officialRatings: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        years: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional, the max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        person: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified person.',
          })
          .exactOptional(),
        personIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified person id.',
              }),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
              }),
          )
          .exactOptional(),
        studios: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        artists: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        excludeArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        artistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
              }),
          )
          .exactOptional(),
        albumArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
              }),
          )
          .exactOptional(),
        contributingArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
              }),
          )
          .exactOptional(),
        albums: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        albumIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
              }),
          )
          .exactOptional(),
        videoTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(VideoTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        minOfficialRating: z
          .string()
          .nullable()
          .meta({
            description: 'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).',
          })
          .exactOptional(),
        isLocked: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are locked.' }),
          )
          .exactOptional(),
        isPlaceHolder: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are placeholders.' }),
          )
          .exactOptional(),
        hasOfficialRating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that have official ratings.' }),
          )
          .exactOptional(),
        collapseBoxSetItems: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Whether or not to hide items behind their boxsets.' }),
          )
          .exactOptional(),
        minWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the minimum width of the item.' }),
          )
          .exactOptional(),
        minHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the minimum height of the item.' }),
          )
          .exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the maximum width of the item.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Filter by the maximum height of the item.' }),
          )
          .exactOptional(),
        is3D: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter by items that are 3D, or not.' }),
          )
          .exactOptional(),
        seriesStatus: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SeriesStatusSchema),
              )
              .nullable()
              .meta({
                description: 'Optional filter by Series Status. Allows multiple, comma delimeted.',
              }),
          )
          .exactOptional(),
        nameStartsWithOrGreater: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally or greater than a given input string.',
          })
          .exactOptional(),
        nameStartsWith: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally than a given input string.',
          })
          .exactOptional(),
        nameLessThan: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is equally or lesser than a given input string.',
          })
          .exactOptional(),
        studioIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimeted.',
              }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Enable the total record count.' })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .default(true)
              .meta({ description: 'Optional, include image information in output.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId/Items/Latest',
    describeRoute({
      operationId: 'GetLatestMedia',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(BaseItemDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(BaseItemDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(BaseItemDtoSchema)),
            },
          },
          description: 'Latest media returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets latest media.',
      tags: ['UserLibrary'],
    }),
    validator('param', z.object({ userId: z.uuid().meta({ description: 'User id.' }) })),
    validator(
      'query',
      z.object({
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        isPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Filter by items that are played, or not.' }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. the max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. include user data.' }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .meta({ description: 'Return item limit.' })
          .exactOptional(),
        groupItems: z
          .stringbool()
          .default(true)
          .meta({ description: 'Whether or not to group items into a parent container.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId/Items/Resume',
    describeRoute({
      operationId: 'GetResumeItems',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Items returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets items based on a query.',
      tags: ['Items'],
    }),
    validator('param', z.object({ userId: z.uuid().meta({ description: 'The user id.' }) })),
    validator(
      'query',
      z.object({
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The start index.' }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The item limit.' }),
          )
          .exactOptional(),
        searchTerm: z.string().nullable().meta({ description: 'The search term.' }).exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
              }),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description: 'Optional. Filter by MediaType. Allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
              }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Enable the total record count.' })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .default(true)
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId/Items/Root',
    describeRoute({
      operationId: 'GetRootFolder',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(BaseItemDtoSchema) },
          },
          description: 'Root folder returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: "Gets the root folder from a user's library.",
      tags: ['UserLibrary'],
    }),
    validator('param', z.object({ userId: z.uuid().meta({ description: 'User id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId/Items/:itemId',
    describeRoute({
      operationId: 'GetItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(BaseItemDtoSchema) },
          },
          description: 'Item returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: "Gets an item from a user's library.",
      tags: ['UserLibrary'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId/Items/:itemId/Intros',
    describeRoute({
      operationId: 'GetIntros',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Intros returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets intros to play before the main media item plays.',
      tags: ['UserLibrary'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId/Items/:itemId/LocalTrailers',
    describeRoute({
      operationId: 'GetLocalTrailers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(BaseItemDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(BaseItemDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(BaseItemDtoSchema)),
            },
          },
          description: "An Microsoft.AspNetCore.Mvc.OkResult containing the item's local trailers.",
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets local trailers for an item.',
      tags: ['UserLibrary'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId/Items/:itemId/Rating',
    describeRoute({
      operationId: 'UpdateUserItemRating',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserItemDataDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(UserItemDataDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(UserItemDataDtoSchema) },
          },
          description: 'Item rating updated.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: "Updates a user's rating for an item.",
      tags: ['UserLibrary'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        likes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether this M:Jellyfin.Api.Controllers.UserLibraryController.UpdateUserItemRating(System.Guid,System.Guid,System.Nullable{System.Boolean}) is likes.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Users/:userId/Items/:itemId/Rating',
    describeRoute({
      operationId: 'DeleteUserItemRating',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserItemDataDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(UserItemDataDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(UserItemDataDtoSchema) },
          },
          description: 'Personal rating removed.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: "Deletes a user's saved personal rating for an item.",
      tags: ['UserLibrary'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId/Items/:itemId/SpecialFeatures',
    describeRoute({
      operationId: 'GetSpecialFeatures',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(BaseItemDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(BaseItemDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(BaseItemDtoSchema)),
            },
          },
          description: 'Special features returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets special features for an item.',
      tags: ['UserLibrary'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId/Password',
    describeRoute({
      operationId: 'UpdateUserPassword',
      responses: {
        '204': { description: 'Password successfully reset.' },
        '401': { description: 'Unauthorized' },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User is not allowed to update the password.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: "Updates a user's password.",
      tags: ['User'],
    }),
    validator('param', z.object({ userId: z.uuid().meta({ description: 'The user id.' }) })),
    validator('json', UpdateUserPasswordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId/PlayedItems/:itemId',
    describeRoute({
      operationId: 'MarkPlayedItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserItemDataDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(UserItemDataDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(UserItemDataDtoSchema) },
          },
          description: 'Item marked as played.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Marks an item as played for user.',
      tags: ['Playstate'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        datePlayed: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The date the item was played.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Users/:userId/PlayedItems/:itemId',
    describeRoute({
      operationId: 'MarkUnplayedItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserItemDataDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(UserItemDataDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(UserItemDataDtoSchema) },
          },
          description: 'Item marked as unplayed.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Marks an item as unplayed for user.',
      tags: ['Playstate'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId/PlayingItems/:itemId',
    describeRoute({
      operationId: 'OnPlaybackStart',
      responses: {
        '204': { description: 'Play start recorded.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Reports that a user has begun playing an item.',
      tags: ['Playstate'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The id of the MediaSource.' })
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The audio stream index.' }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The subtitle stream index.' }),
          )
          .exactOptional(),
        playMethod: PlayMethodSchema.exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        canSeek: z
          .stringbool()
          .default(false)
          .meta({ description: 'Indicates if the client can seek.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Users/:userId/PlayingItems/:itemId',
    describeRoute({
      operationId: 'OnPlaybackStopped',
      responses: {
        '204': { description: 'Playback stop recorded.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Reports that a user has stopped playing an item.',
      tags: ['Playstate'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The id of the MediaSource.' })
          .exactOptional(),
        nextMediaType: z
          .string()
          .nullable()
          .meta({ description: 'The next media type that will play.' })
          .exactOptional(),
        positionTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description:
                  'Optional. The position, in ticks, where playback stopped. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId/PlayingItems/:itemId/Progress',
    describeRoute({
      operationId: 'OnPlaybackProgress',
      responses: {
        '204': { description: 'Play progress recorded.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: "Reports a user's playback progress.",
      tags: ['Playstate'],
    }),
    validator(
      'param',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The id of the MediaSource.' })
          .exactOptional(),
        positionTicks: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Optional. The current position, in ticks. 1 tick = 10000 ms.',
              }),
          )
          .exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The audio stream index.' }),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The subtitle stream index.' }),
          )
          .exactOptional(),
        volumeLevel: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Scale of 0-100.' }),
          )
          .exactOptional(),
        playMethod: PlayMethodSchema.exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        repeatMode: RepeatModeSchema.exactOptional(),
        isPaused: z
          .stringbool()
          .default(false)
          .meta({ description: 'Indicates if the player is paused.' })
          .exactOptional(),
        isMuted: z
          .stringbool()
          .default(false)
          .meta({ description: 'Indicates if the player is muted.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId/Policy',
    describeRoute({
      operationId: 'UpdateUserPolicy',
      responses: {
        '204': { description: 'User policy updated.' },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User policy was not supplied.',
        },
        '401': { description: 'Unauthorized' },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'User policy update forbidden.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Updates a user policy.',
      tags: ['User'],
    }),
    validator('param', z.object({ userId: z.uuid().meta({ description: 'The user id.' }) })),
    validator('json', UserPolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId/Suggestions',
    describeRoute({
      operationId: 'GetSuggestions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Suggestions returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets suggestions.',
      tags: ['Suggestions'],
    }),
    validator('param', z.object({ userId: z.uuid().meta({ description: 'The user id.' }) })),
    validator(
      'query',
      z.object({
        mediaType: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'The media types.' }),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'The type.' }),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The start index.' }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The limit.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to enable the total record count.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId/Views',
    describeRoute({
      operationId: 'GetUserViews',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'User views returned.',
        },
      },
      summary: 'Get user views.',
      tags: ['UserViews'],
    }),
    validator('param', z.object({ userId: z.uuid().meta({ description: 'User id.' }) })),
    validator(
      'query',
      z.object({
        includeExternalContent: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Whether or not to include external views such as channels or live tv.',
              }),
          )
          .exactOptional(),
        presetViews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'Preset views.' }),
          )
          .exactOptional(),
        includeHidden: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether or not to include hidden content.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
