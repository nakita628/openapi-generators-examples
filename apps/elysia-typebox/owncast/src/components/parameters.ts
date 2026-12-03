import { t } from 'elysia'

export const OffsetParamsSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The number of items to skip before starting to collect the result set',
})

export const LimitParamsSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The numbers of items to return',
})

export const AccessTokenParamsSchema = t.String()

export const IndieAuthClientIdParamsSchema = t.String()

export const IndieAuthRedirectURIParamsSchema = t.String()

export const IndieAuthCodeChallengeParamsSchema = t.String()

export const IndieAuthStateParamsSchema = t.String()

export const IndieAuthMeParamsSchema = t.String()
