import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NavigationViewSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  SimpleSuccessResponse,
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

export const navigationViewsHandler = new Hono()
  .get(
    '/navigation_views',
    describeRoute({
      operationId: 'get-navigation-views',
      tags: ['navigation_views'],
      summary: 'Get all navigation views',
      description:
        'Fetch all configured custom navigation views for the current user.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        navigation_views: Type.Optional(
                          Type.Array(NavigationViewSchema, {
                            description:
                              "An array of dictionaries containing the user's navigation views.\n",
                          }),
                        ),
                      },
                      {
                        additionalProperties: false,
                        examples: [
                          {
                            result: 'success',
                            msg: '',
                            navigation_views: [
                              {
                                fragment: 'narrow/is/alerted',
                                is_pinned: false,
                                name: 'Alert Words',
                              },
                            ],
                          },
                        ],
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/navigation_views',
    describeRoute({
      operationId: 'add-navigation-view',
      tags: ['navigation_views'],
      summary: 'Add a navigation view',
      description:
        'Adds a new custom left sidebar navigation view configuration\nfor the current user.\n\nThis can be used both to configure built-in navigation views,\nor to add new navigation views.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
      responses: {
        '200': {
          description: 'Request succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      { result: Type.Optional(Type.Any()), msg: Type.Optional(Type.Any()) },
                      { additionalProperties: false, examples: [{ result: 'success', msg: '' }] },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CodedErrorSchema)),
              examples: {
                invalid_parameters: {
                  value: { code: 'BAD_REQUEST', msg: 'fragment cannot be blank', result: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            fragment: Type.String({
              description:
                'A unique identifier for the view, used to determine navigation\nbehavior when clicked.\n\nClients should use this value to navigate to the corresponding URL hash.\n',
              examples: ['narrow/is/alerted'],
            }),
            is_pinned: Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            name: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The user-facing name for custom navigation views. Omit this\nfield for built-in views.\n',
                  examples: ['Alert Words'],
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            additionalProperties: false,
            description:
              "Represents a user's personal configuration for a specific\nnavigation view (displayed most visibly at the top of the web\napplication's left sidebar).\n\nNavigation views can be either an override to the default\nbehavior of a built-in view, or a custom view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/navigation_views/:fragment',
    describeRoute({
      operationId: 'remove-navigation-view',
      tags: ['navigation_views'],
      summary: 'Remove a navigation view',
      description:
        'Remove a navigation view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
      responses: {
        '200': SimpleSuccessResponse,
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    CodedErrorSchema,
                    Type.Any({
                      description:
                        'A typical failed JSON response for when no navigation\nview exists with the provided fragment:\n',
                      examples: [
                        {
                          code: 'BAD_REQUEST',
                          result: 'error',
                          msg: 'Navigation view does not exist.',
                        },
                      ],
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ fragment: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/navigation_views/:fragment',
    describeRoute({
      operationId: 'edit-navigation-view',
      tags: ['navigation_views'],
      summary: 'Update the navigation view',
      description:
        "Update the details of an existing configured navigation view,\nsuch as its name or whether it's pinned.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      { result: Type.Optional(Type.Any()), msg: Type.Optional(Type.Any()) },
                      { additionalProperties: false, examples: [{ result: 'success', msg: '' }] },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect(
                    [
                      CodedErrorSchema,
                      Type.Any({
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'Built-in views cannot have a custom name',
                            result: 'error',
                          },
                        ],
                      }),
                    ],
                    { description: 'A typical failed JSON response for invalid parameters.\n' },
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    CodedErrorSchema,
                    Type.Any({
                      description:
                        'A typical failed JSON response when no navigation view\nexists with the provided fragment:\n',
                      examples: [
                        {
                          code: 'NOT_FOUND',
                          result: 'error',
                          msg: 'Navigation view does not exist.',
                        },
                      ],
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ fragment: Type.String() }))),
    validator('form', toStandardSchemaV1(Type.Union([Type.Any(), Type.Any()]))),
    (c) => { throw new Error('Not implemented') },
  )
