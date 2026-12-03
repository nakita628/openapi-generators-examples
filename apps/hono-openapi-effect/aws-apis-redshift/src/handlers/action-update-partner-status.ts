import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PartnerIntegrationOutputMessageSchema,
  PartnerNotFoundFaultSchema,
  ClusterNotFoundFaultSchema,
  UnauthorizedPartnerIntegrationFaultSchema,
} from '../components'

export const actionUpdatePartnerStatusHandler = new Hono()
  .get(
    '/#Action=UpdatePartnerStatus',
    describeRoute({
      operationId: 'GET_UpdatePartnerStatus',
      description: 'Updates the status of a partner integration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PartnerIntegrationOutputMessageSchema)),
            },
          },
        },
        '480': {
          description: 'PartnerNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(PartnerNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'UnauthorizedPartnerIntegrationFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedPartnerIntegrationFaultSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccountId: Schema.String.check(
            Schema.isPattern(/^[0-9]+$/),
            Schema.makeFilter((input) => [...input].length === 12, {
              expected: 'a string of 12 characters',
            }),
          ),
          ClusterIdentifier: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-]+$/),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ),
          DatabaseName: Schema.String.check(
            Schema.isPattern(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u),
            Schema.makeFilter((input) => [...input].length <= 127, {
              expected: 'a string of at most 127 characters',
            }),
          ),
          PartnerName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_]+$/),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          Status: Schema.Literals(['Active', 'Inactive', 'RuntimeFailure', 'ConnectionFailure']),
          StatusMessage: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\x20-\x7E]+$/),
              Schema.makeFilter((input) => [...input].length <= 262144, {
                expected: 'a string of at most 262144 characters',
              }),
            ),
          ),
          Action: Schema.Literal('UpdatePartnerStatus'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=UpdatePartnerStatus',
    describeRoute({
      operationId: 'POST_UpdatePartnerStatus',
      description: 'Updates the status of a partner integration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PartnerIntegrationOutputMessageSchema)),
            },
          },
        },
        '480': {
          description: 'PartnerNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(PartnerNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'UnauthorizedPartnerIntegrationFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnauthorizedPartnerIntegrationFaultSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UpdatePartnerStatus'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
