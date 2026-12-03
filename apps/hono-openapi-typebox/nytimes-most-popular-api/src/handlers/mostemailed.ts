import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ArticleWithCountTypeSchema } from '../components'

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

export const mostemailedHandler = new Hono().get(
  '/mostemailed/:section/:time-period.json',
  describeRoute({
    description: '',
    operationId: 'GET_mostemailed-section-time-period-json',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  copyright: Type.Optional(Type.String()),
                  num_results: Type.Optional(Type.Integer()),
                  results: Type.Optional(Type.Array(ArticleWithCountTypeSchema)),
                  status: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  copyright: Type.Optional(Type.String()),
                  num_results: Type.Optional(Type.Integer()),
                  results: Type.Optional(Type.Array(ArticleWithCountTypeSchema)),
                  status: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'An array of Articles',
      },
      '400': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  copyright: 'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                  errors: ["Param 'period' is invalid."],
                  results: [],
                  status: 'ERROR',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  copyright: Type.Optional(Type.String()),
                  errors: Type.Optional(Type.Array(Type.String())),
                  results: Type.Optional(Type.Array(Type.Any())),
                  status: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  copyright: Type.Optional(Type.String()),
                  errors: Type.Optional(Type.Array(Type.String())),
                  results: Type.Optional(Type.Array(Type.Any())),
                  status: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: '',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          'application/xml': {
            examples: { response: { value: '<h1>Developer Over Qps</h1>' } },
            schema: resolver(toStandardSchemaV1(Type.Object({}))),
          },
        },
        description: '',
      },
    },
    security: [{ 'api-key': [] }],
    summary: 'Most Emailed by Section & Time Period',
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        section: Type.Union([
          Type.Literal('Arts'),
          Type.Literal('Automobiles'),
          Type.Literal('Blogs'),
          Type.Literal('Books'),
          Type.Literal('Business Day'),
          Type.Literal('Education'),
          Type.Literal('Fashion & Style'),
          Type.Literal('Food'),
          Type.Literal('Health'),
          Type.Literal('Job Market'),
          Type.Literal('Magazine'),
          Type.Literal('membercenter'),
          Type.Literal('Movies'),
          Type.Literal('Multimedia'),
          Type.Literal('N.Y.%20%2F%20Region'),
          Type.Literal('NYT Now'),
          Type.Literal('Obituaries'),
          Type.Literal('Open'),
          Type.Literal('Opinion'),
          Type.Literal('Public Editor'),
          Type.Literal('Real Estate'),
          Type.Literal('Science'),
          Type.Literal('Sports'),
          Type.Literal('Style'),
          Type.Literal('Sunday Review'),
          Type.Literal('T Magazine'),
          Type.Literal('Technology'),
          Type.Literal('The Upshot'),
          Type.Literal('Theater'),
          Type.Literal('Times Insider'),
          Type.Literal('Today’s Paper'),
          Type.Literal('Travel'),
          Type.Literal('U.S.'),
          Type.Literal('World'),
          Type.Literal('Your Money'),
          Type.Literal('all-sections'),
        ]),
        'time-period': Type.Union([Type.Literal('1'), Type.Literal('7'), Type.Literal('30')]),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
