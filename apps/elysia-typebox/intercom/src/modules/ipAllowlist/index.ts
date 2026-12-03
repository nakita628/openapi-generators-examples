import { Elysia } from 'elysia'
import { ErrorSchema, IpAllowlistSchema } from '../../components/schemas'
import { IpAllowlistModel } from './model'

export const ipAllowlist = new Elysia()
  .model({ Error: ErrorSchema, IpAllowlist: IpAllowlistSchema })
  .get('/ip_allowlist', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: IpAllowlistModel.getIpAllowlistHeaders,
    response: { 200: 'IpAllowlist', 401: 'Error' },
    detail: {
      tags: ['IP Allowlist'],
      summary: 'Get IP allowlist settings',
      description:
        'Retrieve the current IP allowlist configuration for the workspace.\n\nRequires the `manage_ip_allowlist` OAuth scope.\n',
      operationId: 'getIpAllowlist',
    },
  })
  .put('/ip_allowlist', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IpAllowlistModel.updateIpAllowlistHeaders,
    body: 'IpAllowlist',
    response: { 200: 'IpAllowlist', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['IP Allowlist'],
      summary: 'Update IP allowlist settings',
      description:
        'Update the IP allowlist configuration for the workspace.\n\nBoth `enabled` and `ip_allowlist` are optional. A field you omit is left unchanged, and a request with neither returns the current settings without changing anything. Sending `null` for a field is the same as omitting it.\n\nEvery non-blank `ip_allowlist` entry must be an IPv4 address or an IPv4 range in CIDR notation. Blank entries are ignored and surrounding whitespace is trimmed. Any other entry, including an IPv6 address, returns a 422 `parameter_invalid` error.\n\nWhen the update leaves the allowlist enabled with at least one entry, the request must come from an IPv4 address that is on the list. A request from an IPv6 address can never match an IPv4 allowlist, so it returns the lockout 422 below.\n\nRequires the `manage_ip_allowlist` OAuth scope.\n\n{% admonition type="warning" name="Lockout Protection" %}\n  The API will reject updates that would lock out the caller\'s IP address. Ensure your current IP is included in the allowlist when enabling the feature.\n{% /admonition %}\n',
      operationId: 'updateIpAllowlist',
    },
  })
