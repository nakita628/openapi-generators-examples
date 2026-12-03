import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  JsonSchemaGrafanaSchema,
  DbaasUserPasswordSchema,
  DbaasServiceNameSchema,
  DbaasUserUsernameSchema,
} from '../components'

export const dbaasGrafanaHandler = new Hono()
  .put(
    '/dbaas-grafana/:name/maintenance/start',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-grafana/:service-name/user/:username/password/reveal',
    tbValidator(
      'param',
      Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-grafana/:service-name/user/:username/password/reset',
    tbValidator(
      'param',
      Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    tbValidator('json', Type.Object({ password: Type.Optional(DbaasUserPasswordSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-grafana/:name',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-grafana/:name',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    tbValidator(
      'json',
      Type.Object({
        maintenance: Type.Optional(
          Type.Object(
            {
              dow: Type.Union(
                [
                  Type.Literal('saturday'),
                  Type.Literal('tuesday'),
                  Type.Literal('never'),
                  Type.Literal('wednesday'),
                  Type.Literal('sunday'),
                  Type.Literal('friday'),
                  Type.Literal('monday'),
                  Type.Literal('thursday'),
                ],
                { description: 'Day of week for installing updates' },
              ),
              time: Type.String({
                minLength: 8,
                maxLength: 8,
                description: 'Time for installing updates, UTC',
              }),
            },
            { description: 'Automatic maintenance settings' },
          ),
        ),
        plan: Type.Optional(
          Type.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
        ),
        'termination-protection': Type.Optional(
          Type.Boolean({
            description: 'Service is protected against termination and powering off',
          }),
        ),
        'grafana-settings': Type.Optional(JsonSchemaGrafanaSchema),
        'ip-filter': Type.Optional(
          Type.Array(Type.String(), {
            description: 'Allowed CIDR address blocks for incoming connections',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-grafana/:name',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    tbValidator(
      'json',
      Type.Object({
        maintenance: Type.Optional(
          Type.Object(
            {
              dow: Type.Union(
                [
                  Type.Literal('saturday'),
                  Type.Literal('tuesday'),
                  Type.Literal('never'),
                  Type.Literal('wednesday'),
                  Type.Literal('sunday'),
                  Type.Literal('friday'),
                  Type.Literal('monday'),
                  Type.Literal('thursday'),
                ],
                { description: 'Day of week for installing updates' },
              ),
              time: Type.String({
                minLength: 8,
                maxLength: 8,
                description: 'Time for installing updates, UTC',
              }),
            },
            { description: 'Automatic maintenance settings' },
          ),
        ),
        plan: Type.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
        'termination-protection': Type.Optional(
          Type.Boolean({
            description: 'Service is protected against termination and powering off',
          }),
        ),
        'fork-from-service': Type.Optional(DbaasServiceNameSchema),
        'grafana-settings': Type.Optional(JsonSchemaGrafanaSchema),
        'ip-filter': Type.Optional(
          Type.Array(Type.String(), {
            description: 'Allowed CIDR address blocks for incoming connections',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-grafana/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
