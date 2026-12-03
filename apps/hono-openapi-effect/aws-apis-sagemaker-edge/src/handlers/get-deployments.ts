import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GetDeploymentsResultSchema, InternalServiceExceptionSchema } from '../components'

export const getDeploymentsHandler = new Hono().post(
  '/GetDeployments',
  describeRoute({
    operationId: 'GetDeployments',
    description: 'Use to get the active deployments from a device.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetDeploymentsResultSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceExceptionSchema)),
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
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        DeviceName: Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 63, {
            expected: 'a string of at most 63 characters',
          }),
        ).annotate({
          description:
            'The unique name of the device you want to get the configuration of active deployments from.',
        }),
        DeviceFleetName: Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 63, {
            expected: 'a string of at most 63 characters',
          }),
        ).annotate({ description: 'The name of the fleet that the device belongs to.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
