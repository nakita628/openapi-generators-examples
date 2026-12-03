import { Elysia, t } from 'elysia'
import {
  CidrSchema,
  ReceiptFilterNameSchema,
  ReceiptFilterPolicySchema,
  ReceiptIpFilterSchema,
} from '../../components/schemas'
import { ActionCreatereceiptfilterModel } from './model'

export const actionCreatereceiptfilter = new Elysia()
  .model({
    Cidr: CidrSchema,
    ReceiptFilterName: ReceiptFilterNameSchema,
    ReceiptFilterPolicy: ReceiptFilterPolicySchema,
    ReceiptIpFilter: ReceiptIpFilterSchema,
  })
  .get('/#Action=CreateReceiptFilter', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatereceiptfilterModel.GET_CreateReceiptFilterQuery,
    headers: ActionCreatereceiptfilterModel.GET_CreateReceiptFilterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a new IP address filter.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_CreateReceiptFilter',
    },
  })
  .post('/#Action=CreateReceiptFilter', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatereceiptfilterModel.POST_CreateReceiptFilterQuery,
    headers: ActionCreatereceiptfilterModel.POST_CreateReceiptFilterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a new IP address filter.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_CreateReceiptFilter',
    },
  })
