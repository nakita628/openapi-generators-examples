import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DbaasValkeyUserAccessControlSchema,
  JsonSchemaValkeySchema,
  DbaasUserPasswordSchema,
  DbaasServiceNameSchema,
  DbaasUserUsernameSchema,
  EnumMigrationMethodSchema,
} from '../components'

export const dbaasValkeyHandler = new Hono()
  .post(
    '/dbaas-valkey/:name/migration/stop',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-valkey/:service-name/user/:username/password/reset',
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
  .put(
    '/dbaas-valkey/:service-name/user/:username',
    sValidator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    sValidator(
      'json',
      z.object({ 'access-control': DbaasValkeyUserAccessControlSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-valkey/:service-name/user/:username',
    sValidator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-valkey/:name',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-valkey/:name',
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
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        migration: z
          .object({
            host: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description: 'Hostname or IP address of the server where to migrate data from',
              }),
            port: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(65535n))
              .meta({ description: 'Port number of the server where to migrate data from' }),
            password: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'Password for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            ssl: z
              .boolean()
              .meta({ description: 'The server where to migrate data from is secured with SSL' })
              .exactOptional(),
            username: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'User name for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            dbname: z
              .string()
              .min(1)
              .max(63)
              .meta({ description: 'Database name for bootstrapping the initial connection' })
              .exactOptional(),
            'ignore-dbs': z
              .string()
              .min(1)
              .max(2048)
              .meta({
                description:
                  'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
              })
              .exactOptional(),
            method: EnumMigrationMethodSchema.meta({
              description: 'The migration method to be used',
            }).exactOptional(),
          })
          .meta({ description: 'Migrate data from existing server' })
          .exactOptional(),
        version: z.string().min(1).meta({ description: 'Valkey major version' }).exactOptional(),
        'valkey-settings': JsonSchemaValkeySchema.meta({
          description: 'Valkey.conf settings',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-valkey/:name',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    sValidator(
      'json',
      z.object({
        'valkey-settings': JsonSchemaValkeySchema.meta({
          description: 'Valkey.conf settings',
        }).exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'fork-from-service': DbaasServiceNameSchema.meta({
          description: 'Service to fork from',
        }).exactOptional(),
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
        version: z.string().min(1).meta({ description: 'Valkey major version' }).exactOptional(),
        'recovery-backup-name': z
          .string()
          .min(1)
          .meta({
            description: 'Name of a backup to recover from for services that support backup names',
          })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
        migration: z
          .object({
            host: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description: 'Hostname or IP address of the server where to migrate data from',
              }),
            port: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(65535n))
              .meta({ description: 'Port number of the server where to migrate data from' }),
            password: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'Password for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            ssl: z
              .boolean()
              .meta({ description: 'The server where to migrate data from is secured with SSL' })
              .exactOptional(),
            username: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'User name for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            dbname: z
              .string()
              .min(1)
              .max(63)
              .meta({ description: 'Database name for bootstrapping the initial connection' })
              .exactOptional(),
            'ignore-dbs': z
              .string()
              .min(1)
              .max(2048)
              .meta({
                description:
                  'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
              })
              .exactOptional(),
            method: EnumMigrationMethodSchema.meta({
              description: 'The migration method to be used',
            }).exactOptional(),
          })
          .meta({ description: 'Migrate data from existing server' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dbaas-valkey/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/dbaas-valkey/:name/maintenance/start',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-valkey/:service-name/user/:username/password/reveal',
    sValidator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-valkey/:service-name/user',
    sValidator('param', z.object({ 'service-name': DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-valkey/:service-name/user',
    sValidator('param', z.object({ 'service-name': DbaasServiceNameSchema })),
    sValidator(
      'json',
      z.object({
        username: DbaasUserUsernameSchema.meta({ description: 'Username' }),
        'access-control': DbaasValkeyUserAccessControlSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
