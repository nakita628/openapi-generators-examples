import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  JsonSchemaThanosSchema,
  OperationSchema,
  DbaasServiceThanosSchema,
  DbaasServiceNameSchema,
  DbaasUserUsernameSchema,
  DbaasUserThanosSecretsSchema,
} from '../components'

export const dbaasThanosHandler = new Hono()
  .put(
    '/dbaas-thanos/:name/maintenance/start',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Initiate Thanos maintenance update',
      operationId: 'start-dbaas-thanos-maintenance',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-thanos/:service-name/user/:username/password/reveal',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasUserThanosSecretsSchema)),
            },
          },
        },
      },
      description: null,
      summary: 'Reveal the secrets of a DBaaS Thanos user',
      operationId: 'reveal-dbaas-thanos-user-password',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-thanos/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasServiceThanosSchema)),
            },
          },
        },
      },
      description: 'Get a DBaaS Thanos service',
      summary: '',
      operationId: 'get-dbaas-service-thanos',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-thanos/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'Update a DBaaS Thanos service',
      summary: '',
      operationId: 'update-dbaas-service-thanos',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maintenance: Schema.optionalKey(
            Schema.Struct({
              dow: Schema.Literals([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ]).annotate({ description: 'Day of week for installing updates' }),
              time: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 8, {
                  expected: 'a string of 8 characters',
                }),
              ).annotate({ description: 'Time for installing updates, UTC' }),
            }).annotate({ description: 'Automatic maintenance settings' }),
          ),
          plan: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Subscription plan' }),
          ),
          'termination-protection': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Allowed CIDR address blocks for incoming connections',
            }),
          ),
          'thanos-settings': Schema.optionalKey(
            JsonSchemaThanosSchema.annotate({ description: 'Thanos specific settings' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-thanos/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'Create a DBaaS Thanos service',
      summary: 'Create a DBaaS Thanos service',
      operationId: 'create-dbaas-service-thanos',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maintenance: Schema.optionalKey(
            Schema.Struct({
              dow: Schema.Literals([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ]).annotate({ description: 'Day of week for installing updates' }),
              time: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 8, {
                  expected: 'a string of 8 characters',
                }),
              ).annotate({ description: 'Time for installing updates, UTC' }),
            }).annotate({ description: 'Automatic maintenance settings' }),
          ),
          plan: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Subscription plan' }),
          'termination-protection': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Allowed CIDR address blocks for incoming connections',
            }),
          ),
          'thanos-settings': Schema.optionalKey(
            JsonSchemaThanosSchema.annotate({ description: 'Thanos specific settings' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-thanos/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Delete a Thanos service',
      operationId: 'delete-dbaas-service-thanos',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
