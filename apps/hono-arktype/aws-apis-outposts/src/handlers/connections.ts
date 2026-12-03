import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const connectionsHandler = new Hono()
  .get(
    '/connections/:ConnectionId',
    sValidator(
      'param',
      type({
        ConnectionId: type('string')
          .and(/^[a-zA-Z0-9+\/=]{1,1024}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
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
    '/connections',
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
    sValidator(
      'json',
      type({
        DeviceSerialNumber: type('string')
          .and(/^(\w+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(' The serial number of the dongle. '),
        AssetId: type('string')
          .and(/^(\w+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(' The ID of the Outpost server. '),
        ClientPublicKey: type('string')
          .and(/^[a-zA-Z0-9\/+]{43}=$/)
          .narrow((data, ctx) => [...data].length === 44 || ctx.mustBe('exactly 44 characters'))
          .describe(' The public key of the client. '),
        NetworkInterfaceDeviceIndex: type('number.integer >= 0 & number.integer <= 1').describe(
          ' The device index of the network interface on the Outpost server. ',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
