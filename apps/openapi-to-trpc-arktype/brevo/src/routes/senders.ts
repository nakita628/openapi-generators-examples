import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sendersRouter = t.router({
  getSenders: t.procedure
    .input(type({ 'ip?': 'string', 'domain?': 'string' }))
    .output(
      type({
        'senders?': type(
          type({
            active: type('boolean').describe(
              'Status of sender (true=activated, false=deactivated)',
            ),
            email: type('string.email').describe('From Email associated to the sender'),
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Id of the sender'),
            ips: type(
              type({
                domain: type('string').describe('Domain of the IP'),
                ip: type('string').describe('Dedicated IP available in your account'),
                weight: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('Weight of the IP for this sender'),
              }),
            )
              .array()
              .describe(
                'List of dedicated IP(s) available in the account. This\ndata is displayed only for dedicated IPs. For standard accounts,\nthis will be an empty array.',
              ),
            name: type('string').describe('From Name associated to the sender'),
          }),
        )
          .array()
          .describe('List of the senders available in your account'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSenders: t.procedure
    .input(
      type({
        email: type('string.email').describe(
          'From email to use for the sender. A verification email will be\nsent to this address.',
        ),
        'ips?': type(
          type({
            domain: type('string').describe('Domain of the IP'),
            ip: type('string').describe('Dedicated IP available in your account'),
            'weight?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
              .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
              .describe(
                "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
              ),
          }),
        )
          .array()
          .describe(
            '**Mandatory in case of dedicated IP**. IPs to associate to the\nsender. Not required for standard accounts.',
          ),
        name: type('string').describe('From Name to use for the sender'),
      }),
    )
    .output(
      type({
        'dkimError?': type('boolean').describe(
          'Status of DKIM configuration for the sender (true = DKIM not\nwell configured, false = DKIM well configured)',
        ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the Sender created'),
        'spfError?': type('boolean').describe(
          'Status of SPF configuration for the sender (true = SPF not\nwell configured, false = SPF well configured)',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersDomains: t.procedure
    .output(
      type({
        domains: type(
          type({
            id: type('string').describe('Unique identifier of the domain'),
            domain_name: type('string').describe('Domain name'),
            authenticated: type('boolean').describe(
              'Status of domain authentication (true=authenticated,\nfalse=non authenticated)',
            ),
            verified: type('boolean').describe(
              'Status of domain verification (true=verified, false=non\nverified)',
            ),
            'ip?': type('string | null').describe(
              'Dedicated IP associated with domain (null if none)',
            ),
            provider: type('string').describe('DNS provider for the domain'),
            creator: type({
              id: type('string').describe("Creator's user ID"),
              email: type('string').describe("Creator's email address"),
              creationDate: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Domain creation date'),
            }).describe('Information about who created the domain'),
          }),
        )
          .array()
          .describe('List of the domains available in your account'),
        count: type('number.integer').describe('Total number of domains'),
        current_page: type('number.integer').describe('Current page number'),
        total_pages: type('number.integer').describe('Total number of pages'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersDomains: t.procedure
    .input(
      type({
        name: type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ).describe('Domain name to be added'),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the Domain created'),
        domain_name: type('string').describe('Domain name'),
        'domain_provider?': type('string').describe('Detected domain provider'),
        message: type('string').describe('Success message with next steps'),
        'dns_records?': type({
          brevo_code: type({
            host_name: type('string').describe('DNS record hostname'),
            type: type('string').describe('DNS record type'),
            value: type('string').describe('DNS record value'),
            status: type('boolean').describe('Whether the record is properly configured'),
          }).describe('Brevo verification code record'),
          dkim_record: type({
            host_name: type('string').describe('DNS record hostname'),
            type: type('string').describe('DNS record type'),
            value: type('string').describe('DNS record value'),
            status: type('boolean').describe('Whether the record is properly configured'),
          }).describe('DKIM authentication record'),
          dmarc_record: type({
            host_name: type('string').describe('DNS record hostname'),
            type: type('string').describe('DNS record type'),
            value: type('string').describe('DNS record value'),
            status: type('boolean').describe('Whether the record is properly configured'),
          }).describe('DMARC policy record'),
        }).describe('DNS records required for domain authentication'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersDomainsDomainName: t.procedure
    .input(type({ domainName: 'string' }))
    .output(
      type({
        domain: type('string').describe('Domain name'),
        verified: type('boolean').describe(
          'Status of domain verification (true=verified, false=non\nverified)',
        ),
        authenticated: type('boolean').describe(
          'Status of domain authentication (true=authenticated, false=non\nauthenticated)',
        ),
        dns_records: type({
          brevo_code: type({
            host_name: type('string').describe('DNS record hostname'),
            type: type('string').describe('DNS record type'),
            value: type('string').describe('DNS record value'),
            status: type('boolean').describe('Whether the record is properly configured'),
          }).describe('Brevo verification code record'),
          dkim_record: type({
            host_name: type('string').describe('DNS record hostname'),
            type: type('string').describe('DNS record type'),
            value: type('string').describe('DNS record value'),
            status: type('boolean').describe('Whether the record is properly configured'),
          }).describe('DKIM authentication record'),
          dmarc_record: type({
            host_name: type('string').describe('DNS record hostname'),
            type: type('string').describe('DNS record type'),
            value: type('string').describe('DNS record value'),
            status: type('boolean').describe('Whether the record is properly configured'),
          }).describe('DMARC policy record'),
        }).describe('DNS records configuration and status'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSendersDomainsDomainName: t.procedure.input(type({ domainName: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSendersDomainsDomainNameAuthenticate: t.procedure
    .input(type({ domainName: 'string' }))
    .output(
      type({
        domain_name: type('string').describe('Domain name that was authenticated'),
        message: type('string').describe('Success message confirming authentication'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersIps: t.procedure
    .output(
      type({
        ips: type(
          type({
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the dedicated IP'),
            active: type('boolean').describe('Status of the IP (true=active, false=inactive)'),
            domain: type('string').describe('Domain associated to the IP'),
            ip: type('string').describe('Dedicated IP address'),
          }),
        )
          .array()
          .describe(
            'Dedicated IP(s) available on your account. Returns empty array\nfor standard accounts without dedicated IPs.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSendersSenderId: t.procedure
    .input(
      type({
        senderId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'email?': type('string.email').describe('From Email to update the sender'),
        'ips?': type(
          type({
            domain: type('string').describe('Domain of the IP'),
            ip: type('string').describe('Dedicated IP available in your account'),
            'weight?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
              .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
              .describe(
                "Weight to apply to the IP. Sum of all IP weights must be\n100. Should be passed for either ALL or NONE of the IPs.\nIf it's not passed, the sending will be equally balanced\non all IPs.",
              ),
          }),
        )
          .array()
          .describe(
            '**Only in case of dedicated IP**. IPs to associate to the\nsender. If passed, will replace all the existing IPs. Not required for standard accounts.',
          ),
        'name?': type('string').describe('From Name to update the sender'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSendersSenderId: t.procedure
    .input(
      type({
        senderId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersSenderIdIps: t.procedure
    .input(
      type({
        senderId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        ips: type(
          type({
            domain: type('string').describe('Domain associated to the IP'),
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the dedicated IP'),
            ip: type('string').describe('Dedicated IP address'),
            weight: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Weight of the IP for this sender'),
          }),
        )
          .array()
          .describe(
            'Dedicated IP(s) linked to a sender. Returns empty array for standard accounts\nwithout dedicated IPs.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSendersSenderIdValidate: t.procedure
    .input(
      type({
        senderId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        otp: type('number.integer >= 100000 & number.integer <= 999999').describe(
          '6 digit OTP received on email',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
