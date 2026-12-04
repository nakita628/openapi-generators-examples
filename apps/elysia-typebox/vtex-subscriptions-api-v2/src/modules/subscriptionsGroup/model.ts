import { t, type UnwrapSchema } from 'elysia'

export const SubscriptionsGroupModel = {
  GetAllsubscriptiongroupHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetsubscriptiongrouplistHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetNextpurchaseParams: t.Object({ dateStr: t.String() }),
  GetNextpurchaseHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetSimulatebysubscriptionGroupParams: t.Object({ groupId: t.String({ example: '1' }) }),
  GetSimulatebysubscriptionGroupHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetSubscriptionbygroupIdParams: t.Object({ groupId: t.String({ example: '1' }) }),
  GetSubscriptionbygroupIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  UpdateSubscriptionbygroupIdParams: t.Object({ groupId: t.String({ example: '1' }) }),
  AdditemsubscriptionGroupIdParams: t.Object({ groupId: t.String({ example: '1' }) }),
  AdditemsubscriptionGroupIdHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetaddressesbygroupIdParams: t.Object({ groupId: t.String({ example: '' }) }),
  GetaddressesbygroupIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  InsertAddressesbygroupIdParams: t.Object({ groupId: t.String({ example: '1' }) }),
  InsertAddressesbygroupIdHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  CancelSubscriptionbygroupIdParams: t.Object({ groupId: t.String({ example: '1' }) }),
  CancelSubscriptionbygroupIdHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetConfigsubscriptionsgroupParams: t.Object({ groupId: t.String({ example: '1' }) }),
  GetConfigsubscriptionsgroupHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetConversationMessagebygroupIdParams: t.Object({ groupId: t.String({ example: '1' }) }),
  GetConversationMessagebygroupIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetfrequencyoptionsbygroupIdParams: t.Object({ groupId: t.String({ example: '1' }) }),
  GetfrequencyoptionsbygroupIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetpaymentSystembygroupIdParams: t.Object({ groupId: t.String({ example: '1' }) }),
  GetpaymentSystembygroupIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetwillcreatebygroupIdParams: t.Object({ groupId: t.String({ example: '1' }) }),
  GetwillcreatebygroupIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  RetrysubscriptionbygroupIdParams: t.Object({
    groupId: t.String({ example: '1' }),
    instanceId: t.String(),
  }),
  RetrysubscriptionbygroupIdHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
} as const

export type SubscriptionsGroupModel = {
  [k in keyof typeof SubscriptionsGroupModel]: UnwrapSchema<(typeof SubscriptionsGroupModel)[k]>
}
