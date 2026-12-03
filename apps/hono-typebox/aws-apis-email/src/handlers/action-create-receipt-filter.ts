import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ReceiptFilterNameSchema, ReceiptIpFilterSchema } from '../components'

export const actionCreateReceiptFilterHandler = new Hono()
  .get(
    '/#Action=CreateReceiptFilter',
    tbValidator(
      'query',
      Type.Object({
        Filter: Type.Object(
          {
            Name: Type.Intersect([
              ReceiptFilterNameSchema,
              Type.Any({
                description:
                  '<p>The name of the IP address filter. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
              }),
            ]),
            IpFilter: Type.Intersect([
              ReceiptIpFilterSchema,
              Type.Any({
                description:
                  'A structure that provides the IP addresses to block or allow, and whether to block or allow incoming mail from them.',
              }),
            ]),
          },
          {
            description:
              '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
          },
        ),
        Action: Type.Literal('CreateReceiptFilter'),
        Version: Type.Literal('2010-12-01'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateReceiptFilter',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateReceiptFilter'),
        Version: Type.Literal('2010-12-01'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
