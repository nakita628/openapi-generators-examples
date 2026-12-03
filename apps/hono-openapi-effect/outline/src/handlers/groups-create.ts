import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  GroupSchema,
  PolicySchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const groupsCreateHandler = new Hono().post(
  '/groups.create',
  describeRoute({
    tags: ['Groups'],
    summary: 'Create a group',
    description:
      'Create a new group with the specified name. Groups can be used to organize users and assign collection permissions to multiple users at once.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(GroupSchema),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'groupsCreate',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['Designers'] }),
        description: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ).annotate({ description: 'A short description of the group.' }),
        ),
        icon: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'An icon or emoji to use as the group icon.',
          }),
        ),
        color: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/))).annotate({
            description: 'The color of the group icon in hex format.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
