import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, IpAllowlistSchema, IntercomVersionSchema } from '../components'

export const ipAllowlistHandler = new Hono()
  .get(
    '/ip_allowlist',
    describeRoute({
      summary: 'Get IP allowlist settings',
      tags: ['IP Allowlist'],
      operationId: 'getIpAllowlist',
      description:
        'Retrieve the current IP allowlist configuration for the workspace.\n\nRequires the `manage_ip_allowlist` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: {
                    type: 'ip_allowlist',
                    enabled: true,
                    ip_allowlist: ['192.168.1.0/24', '10.0.0.1'],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(IpAllowlistSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ip_allowlist',
    describeRoute({
      summary: 'Update IP allowlist settings',
      tags: ['IP Allowlist'],
      operationId: 'updateIpAllowlist',
      description:
        'Update the IP allowlist configuration for the workspace.\n\nBoth `enabled` and `ip_allowlist` are optional. A field you omit is left unchanged, and a request with neither returns the current settings without changing anything. Sending `null` for a field is the same as omitting it.\n\nEvery non-blank `ip_allowlist` entry must be an IPv4 address or an IPv4 range in CIDR notation. Blank entries are ignored and surrounding whitespace is trimmed. Any other entry, including an IPv6 address, returns a 422 `parameter_invalid` error.\n\nWhen the update leaves the allowlist enabled with at least one entry, the request must come from an IPv4 address that is on the list. A request from an IPv6 address can never match an IPv4 allowlist, so it returns the lockout 422 below.\n\nRequires the `manage_ip_allowlist` OAuth scope.\n\n{% admonition type="warning" name="Lockout Protection" %}\n  The API will reject updates that would lock out the caller\'s IP address. Ensure your current IP is included in the allowlist when enabling the feature.\n{% /admonition %}\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: {
                    type: 'ip_allowlist',
                    enabled: true,
                    ip_allowlist: ['192.168.1.0/24', '10.0.0.1'],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(IpAllowlistSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Validation error',
          content: {
            'application/json': {
              examples: {
                'Lockout Protection': {
                  value: {
                    type: 'error.list',
                    request_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'Your IP (1.2.3.4) is not on the allowlist. Saving would lock you out of this workspace.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IpAllowlistSchema)),
    (c) => { throw new Error('Not implemented') },
  )
