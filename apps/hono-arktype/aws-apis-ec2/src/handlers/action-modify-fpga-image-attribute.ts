import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StringSchema, LoadPermissionRequestSchema } from '../components'

export const actionModifyFpgaImageAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyFpgaImageAttribute',
    sValidator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        FpgaImageId: 'string',
        'Attribute?': "'description' | 'name' | 'loadPermission' | 'productCodes'",
        'OperationType?': "'add' | 'remove'",
        'UserId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'UserGroup?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'ProductCode?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'LoadPermission?': type({
          'Add?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(LoadPermissionRequestSchema).and('unknown')).array(),
            ),
          ).and(type('unknown').describe('The load permissions to add.')),
          'Remove?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(LoadPermissionRequestSchema).and('unknown')).array(),
            ),
          ).and(type('unknown').describe('The load permissions to remove.')),
        }).describe(
          'Describes modifications to the load permissions of an Amazon FPGA image (AFI).',
        ),
        'Description?': 'string',
        'Name?': 'string',
        Action: "'ModifyFpgaImageAttribute'",
        Version: "'2016-11-15'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyFpgaImageAttribute',
    sValidator('query', type({ Action: "'ModifyFpgaImageAttribute'", Version: "'2016-11-15'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
