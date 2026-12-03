import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CurrencyCodeSchema,
  DisputeSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  TransactionEmbedSchema,
  TransactionLinkSchema,
} from '../components'

const t = initTRPC.create()

export const disputesRouter = t.router({
  getDisputes: t.procedure
    .input(
      type({
        'filter?': 'string',
        'sort?': 'string[]',
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'q?': 'string',
        'expand?': 'string',
      }),
    )
    .output(type(DisputeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisputes: t.procedure
    .input(DisputeSchema)
    .output(DisputeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisputesId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DisputeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDisputesId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_embedded?': type(type(TransactionEmbedSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          ),
        '_links?': type(type(type(SelfLinkSchema).or(TransactionLinkSchema)).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'acquirerReferenceNumber?': type('string').describe(
          "The dispute's acquirer reference number.",
        ),
        amount: type('number').describe('The dispute amount.'),
        'caseId?': type('string').describe('The case ID for the dispute.'),
        'category?': type(
          "'fraud' | 'unrecognized' | 'product-not-received' | 'product-unacceptable' | 'product-not-refunded' | 'duplicate' | 'subscription-canceled' | 'uncategorized'",
        ).describe("The dispute's category."),
        'createdTime?': ServerTimestampSchema.describe('Dispute created time.'),
        currency: CurrencyCodeSchema,
        'customerId?': type('string').describe("The dispute's customer ID."),
        'deadlineTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Dispute deadline time.'),
        postedTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Dispute posted time.'),
        'rawResponse?': type('string').describe('Dispute raw response from gateway.'),
        reasonCode: type
          .enumerated(
            '1000',
            '10.1',
            '10.2',
            '10.3',
            '10.4',
            '10.5',
            '11.1',
            '11.2',
            '11.3',
            '12',
            '12.1',
            '12.2',
            '12.3',
            '12.4',
            '12.5',
            '12.6',
            '12.7',
            '13.1',
            '13.2',
            '13.3',
            '13.4',
            '13.5',
            '13.6',
            '13.7',
            '13.8',
            '13.9',
            '2',
            '30',
            '31',
            '35',
            '37',
            '40',
            '41',
            '42',
            '46',
            '47',
            '49',
            '50',
            '53',
            '54',
            '55',
            '57',
            '59',
            '60',
            '62',
            '7',
            '70',
            '71',
            '72',
            '73',
            '74',
            '75',
            '76',
            '77',
            '79',
            '8',
            '80',
            '81',
            '82',
            '83',
            '85',
            '86',
            '93',
            '00',
            '63',
            'A01',
            'A02',
            'A08',
            'F10',
            'F14',
            'F22',
            'F24',
            'F29',
            'C02',
            'C04',
            'C05',
            'C08',
            'C14',
            'C18',
            'C28',
            'C31',
            'C32',
            'M10',
            'M49',
            'P01',
            'P03',
            'P04',
            'P05',
            'P07',
            'P08',
            'P22',
            'P23',
            'R03',
            'R13',
            'M01',
            'FR1',
            'FR4',
            'FR6',
            'AL',
            'AP',
            'AW',
            'CA',
            'CD',
            'CR',
            'DA',
            'DP',
            'DP1',
            'EX',
            'IC',
            'IN',
            'IS',
            'LP',
            'N',
            'NA',
            'NC',
            'P',
            'RG',
            'RM',
            'RN1',
            'RN2',
            'SV',
            'TF',
            'TNM',
            'UA01',
            'UA02',
            'UA32',
            'UA99',
            'UA03',
            'UA10',
            'UA11',
            'UA12',
            'UA18',
            'UA20',
            'UA21',
            'UA22',
            'UA23',
            'UA28',
            'UA30',
            'UA31',
            'UA38',
            'duplicate',
            'fraudulent',
            'subscription_canceled',
            'product_unacceptable',
            'product_not_received',
            'unrecognized',
            'credit_not_processed',
            'customer_initiated',
            'incorrect_account_details',
            'insufficient_funds',
            'bank_cannot_process',
            'debit_not_authorized',
            'general',
            'pre-chargeback-alert',
            '0',
            '1',
            '2',
            '3',
            '4',
            '5',
            '6',
            '7',
            '9',
            '51',
            'A',
            'B',
          )
          .describe("The dispute's reason code."),
        'resolvedTime?': ServerTimestampSchema.describe('Dispute resolved time.'),
        status: type(
          "'response-needed' | 'under-review' | 'forfeited' | 'won' | 'lost' | 'unknown'",
        ).describe("The dispute's status."),
        transactionId: type('string').describe("The dispute's transaction ID."),
        type: type(
          "'information-request' | 'first-chargeback' | 'second-chargeback' | 'arbitration' | 'fraud' | 'ethoca-alert' | 'verifi-alert'",
        ).describe("The dispute's type."),
        'updatedTime?': ServerTimestampSchema.describe('Dispute updated time.'),
      }),
    )
    .output(DisputeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
