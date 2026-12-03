import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  JsonSchemaClickhouseSchema,
  DbaasUserPasswordSchema,
  DbaasClickhouseUserRoleInputSchema,
  DbaasServiceNameSchema,
  DbaasUserUsernameSchema,
} from '../components'

export const dbaasClickhouseHandler = new Hono()
  .get(
    '/dbaas-clickhouse/:name',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-clickhouse/:name',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    sValidator(
      'json',
      z.object({
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        version: z
          .string()
          .min(1)
          .meta({ description: 'ClickHouse major version' })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'clickhouse-settings': JsonSchemaClickhouseSchema.meta({
          description: 'ClickHouse-specific settings',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-clickhouse/:name',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    sValidator(
      'json',
      z.object({
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        version: z
          .string()
          .min(1)
          .meta({ description: 'ClickHouse major version' })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'clickhouse-settings': JsonSchemaClickhouseSchema.meta({
          description: 'ClickHouse-specific settings',
        }).exactOptional(),
        'fork-from-service': DbaasServiceNameSchema.meta({
          description: 'Service to fork from',
        }).exactOptional(),
        'recovery-backup-name': z
          .string()
          .min(1)
          .meta({
            description: 'Name of a backup to recover from for services that support backup names',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dbaas-clickhouse/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/dbaas-clickhouse/:service-name/role',
    sValidator('param', z.object({ 'service-name': DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-clickhouse/:service-name/role/:role-uuid',
    sValidator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, 'role-uuid': z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-clickhouse/:service-name/user/:username/password/reset',
    sValidator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    sValidator(
      'json',
      z.object({
        password: DbaasUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-clickhouse/:service-name/acl-config',
    sValidator('param', z.object({ 'service-name': DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-clickhouse/:service-name/user',
    sValidator('param', z.object({ 'service-name': DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-clickhouse/:service-name/user',
    sValidator('param', z.object({ 'service-name': DbaasServiceNameSchema })),
    sValidator(
      'json',
      z.object({
        username: DbaasUserUsernameSchema.meta({ description: 'Username' }),
        password: DbaasUserPasswordSchema.meta({ description: 'Password' }).exactOptional(),
        roles: z
          .array(DbaasClickhouseUserRoleInputSchema)
          .meta({ description: 'ClickHouse roles to grant to the user' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-clickhouse/:service-name/user/:username/password/reveal',
    sValidator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-clickhouse/:service-name/user/:user-uuid',
    sValidator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, 'user-uuid': z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-clickhouse/:name/maintenance/start',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
