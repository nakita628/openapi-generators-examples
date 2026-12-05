import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(type({ 'f?': 'string' }))
    .output(
      type({
        'title?': 'string',
        'description?': 'string',
        links: type(
          type({
            href: 'string',
            rel: 'string',
            'type?': 'string',
            'hreflang?': 'string',
            'title?': 'string',
            'length?': 'number.integer',
            'templated?': type('boolean').describe(
              'defines if the link href value is a template with values requiring replacement',
            ),
          }),
        ).array(),
        'keywords?': 'string[]',
        'provider?': type({
          'name?': type('string').describe('Name of organization providing the service'),
          'url?': type('string').describe('Link to service providers website'),
        }),
        'contact?': type({
          'email?': type('string').describe('Email address of service provider'),
          'phone?': type('string').describe('Phone number of service provider'),
          'fax?': type('string').describe('Fax number of service provider'),
          'hours?': 'string',
          'instructions?': 'string',
          'address?': 'string',
          'postalCode?': 'string',
          'city?': 'string',
          'stateorprovince?': 'string',
          'country?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
