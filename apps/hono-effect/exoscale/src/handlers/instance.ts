import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AntiAffinityGroupRefSchema,
  TemplateRefSchema,
  PublicIpAssignmentSchema,
  LabelsSchema,
  SshKeyRefSchema,
  SecurityGroupRefSchema,
  DeployTargetRefSchema,
  InstanceTypeRefSchema,
} from '../components'

export const instanceHandler = new Hono()
  .post(
    '/instance/:id:create-snapshot',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:id:password',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:resize-disk',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'disk-size': Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(10n),
              Schema.isLessThanOrEqualToBigInt(51200n),
            )
            .annotate({ description: 'Instance disk size in GiB' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:reset-password',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:start',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'rescue-profile': Schema.optionalKey(
            Schema.Literals(['netboot-efi', 'netboot']).annotate({
              description:
                'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:id:enable-tpm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:scale',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'instance-type': InstanceTypeRefSchema.annotate({ description: 'Instance Type' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:stop',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:add-protection',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:id/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          field: Schema.Literal('labels'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:remove-protection',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:reset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template: Schema.optionalKey(
            TemplateRefSchema.annotate({ description: 'Template to recreate Instance from' }),
          ),
          'disk-size': Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(10n),
                Schema.isLessThanOrEqualToBigInt(51200n),
              )
              .annotate({ description: 'Instance disk size in GiB' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Instance name' }),
          ),
          'user-data': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 32768, {
                expected: 'a string of at most 32768 characters',
              }),
            ).annotate({ description: 'Instance Cloud-init user-data (base64 encoded)' }),
          ),
          'public-ip-assignment': Schema.optionalKey(
            PublicIpAssignmentSchema.annotate({ description: 'Assign public IP to the Instance' }),
          ),
          labels: Schema.optionalKey(
            Schema.NullOr(LabelsSchema).annotate({ description: 'Resource labels' }),
          ),
          'application-consistent-snapshot-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable/Disable Application Consistent Snapshot for Instance',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:reboot',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'manager-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'manager-type': Schema.optionalKey(Schema.Literal('instance-pool')),
          'ip-address': Schema.optionalKey(Schema.String),
          labels: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-consistent-snapshot-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable application-consistent snapshot for the instance',
            }),
          ),
          'anti-affinity-groups': Schema.optionalKey(
            Schema.Array(AntiAffinityGroupRefSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Instance Anti-affinity Groups' }),
          ),
          'public-ip-assignment': Schema.optionalKey(
            PublicIpAssignmentSchema.annotate({ description: 'Assign public IP to the Instance' }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
          'auto-start': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Start Instance on creation (default: true)' }),
          ),
          'security-groups': Schema.optionalKey(
            Schema.Array(SecurityGroupRefSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Instance Security Groups' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Instance name' }),
          ),
          'instance-type': InstanceTypeRefSchema.annotate({ description: 'Instance Type' }),
          template: TemplateRefSchema.annotate({ description: 'Instance Template' }),
          'secureboot-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable secure boot' }),
          ),
          'ssh-key': Schema.optionalKey(
            SshKeyRefSchema.annotate({
              description: 'Instance SSH Key',
              jsonSchemaDeprecated: true,
            }),
          ),
          'user-data': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 32768, {
                expected: 'a string of at most 32768 characters',
              }),
            ).annotate({ description: 'Instance Cloud-init user-data (base64 encoded)' }),
          ),
          'tpm-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable Trusted Platform Module (TPM)' }),
          ),
          'deploy-target': Schema.optionalKey(
            DeployTargetRefSchema.annotate({ description: 'Instance Deploy Target' }),
          ),
          'ipv6-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
            }),
          ),
          'disk-size': Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(10n),
              Schema.isLessThanOrEqualToBigInt(51200n),
            )
            .annotate({ description: 'Instance disk size in GiB' }),
          'ssh-keys': Schema.optionalKey(
            Schema.Array(SshKeyRefSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Instance SSH Keys' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:instance-id:revert-snapshot',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'instance-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Snapshot ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
