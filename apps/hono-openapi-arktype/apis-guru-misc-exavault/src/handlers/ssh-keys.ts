import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SSHKeyCollectionResponseSchema, SSHKeyResponseSchema } from '../components'

export const sshKeysHandler = new Hono()
  .get(
    '/ssh-keys',
    describeRoute({
      description:
        'Returns a list of SSH Keys within the account. Can be filtered for a single user.',
      operationId: 'getSSHKeysList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SSHKeyCollectionResponseSchema) } },
          description: 'Successful Operation',
        },
      },
      summary: 'Get metadata for a list of SSH Keys',
      tags: ['SSH Keys'],
    }),
    validator(
      'query',
      type({
        'userId?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ssh-keys',
    describeRoute({
      description:
        "Create a new SSH Key for a user. Provide the Public Key as formatted from the ssh-keygen command (openssh format or RFC-4716 format).\n\nIf you'd prefer to let us generate your key automatically, you can log in to your account via the web portal and set up new keys via the SSH Keys page. ",
      operationId: 'addSSHKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SSHKeyResponseSchema) } },
          description: 'Successful Operation',
        },
      },
      summary: 'Create a new SSH Key',
      tags: ['SSH Keys'],
    }),
    validator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    validator(
      'json',
      type({
        publicKey: type('string').describe(
          'Public Key to provide ExaVault. You can provide the Public Key as formatted from the ssh-keygen command or a standard rfc-4716 format. ',
        ),
        userId: type('number.integer').describe('ID of the user to assign the new key to. '),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ssh-keys/:id',
    describeRoute({
      description: 'Return the information for a single SSH Key',
      operationId: 'getSSHKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SSHKeyResponseSchema) } },
          description: 'Successful Operation',
        },
      },
      summary: 'Get metadata for an SSH Key',
      tags: ['SSH Keys'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ssh-keys/:id',
    describeRoute({
      description:
        'Delete the specified SSH key. This will not delete or deactivate the user tied to the key.',
      operationId: 'deleteSSHKey',
      responses: { '200': { description: 'Successful Operation' } },
      summary: 'Delete an SSH Key',
      tags: ['SSH Keys'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
