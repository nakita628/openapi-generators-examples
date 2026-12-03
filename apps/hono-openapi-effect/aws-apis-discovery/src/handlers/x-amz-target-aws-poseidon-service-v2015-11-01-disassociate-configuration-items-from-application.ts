import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AuthorizationErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServerInternalErrorExceptionSchema,
  HomeRegionNotSetExceptionSchema,
  DisassociateConfigurationItemsFromApplicationResponseSchema,
  DisassociateConfigurationItemsFromApplicationRequestSchema,
} from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication',
    describeRoute({
      operationId: 'DisassociateConfigurationItemsFromApplication',
      description: 'Disassociates one or more configuration items from an application.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  DisassociateConfigurationItemsFromApplicationResponseSchema,
                ),
              ),
            },
          },
        },
        '480': {
          description: 'AuthorizationErrorException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationErrorExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServerInternalErrorException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServerInternalErrorExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'HomeRegionNotSetException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HomeRegionNotSetExceptionSchema)),
            },
          },
        },
      },
    }),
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
          'x-amz-target': Schema.Literal(
            'AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(DisassociateConfigurationItemsFromApplicationRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
