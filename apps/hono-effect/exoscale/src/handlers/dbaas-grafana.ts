import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  JsonSchemaGrafanaSchema,
  DbaasUserPasswordSchema,
  DbaasServiceNameSchema,
  DbaasUserUsernameSchema,
} from '../components'

export const dbaasGrafanaHandler = new Hono()
  .put(
    '/dbaas-grafana/:name/maintenance/start',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-grafana/:service-name/user/:username/password/reveal',
    sValidator(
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
  .put(
    '/dbaas-grafana/:service-name/user/:username/password/reset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            DbaasUserPasswordSchema.annotate({ description: 'New password' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-grafana/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-grafana/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    sValidator(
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
          'grafana-settings': Schema.optionalKey(
            JsonSchemaGrafanaSchema.annotate({ description: 'Grafana specific settings' }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Allowed CIDR address blocks for incoming connections',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-grafana/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    sValidator(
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
          'fork-from-service': Schema.optionalKey(
            DbaasServiceNameSchema.annotate({ description: 'Service to fork from' }),
          ),
          'grafana-settings': Schema.optionalKey(
            JsonSchemaGrafanaSchema.annotate({ description: 'Grafana specific settings' }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Allowed CIDR address blocks for incoming connections',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-grafana/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
