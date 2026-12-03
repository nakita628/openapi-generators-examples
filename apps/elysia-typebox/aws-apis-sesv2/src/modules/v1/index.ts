import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DkimSigningKeyLengthSchema,
  DkimStatusSchema,
  DnsTokenSchema,
  DnsTokenListSchema,
  NotFoundExceptionSchema,
  PrivateKeySchema,
  PutEmailIdentityDkimSigningAttributesResponseSchema,
  SelectorSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DkimSigningKeyLength: DkimSigningKeyLengthSchema,
    DkimStatus: DkimStatusSchema,
    DnsToken: DnsTokenSchema,
    DnsTokenList: DnsTokenListSchema,
    NotFoundException: NotFoundExceptionSchema,
    PrivateKey: PrivateKeySchema,
    PutEmailIdentityDkimSigningAttributesResponse:
      PutEmailIdentityDkimSigningAttributesResponseSchema,
    Selector: SelectorSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .put('/v1/email/identities/:EmailIdentity/dkim/signing', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PutEmailIdentityDkimSigningAttributesParams,
    headers: V1Model.PutEmailIdentityDkimSigningAttributesHeaders,
    body: V1Model.PutEmailIdentityDkimSigningAttributesBody,
    response: {
      200: 'PutEmailIdentityDkimSigningAttributesResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Used to configure or change the DKIM authentication settings for an email domain identity. You can use this operation to do any of the following:</p> <ul> <li> <p>Update the signing attributes for an identity that uses Bring Your Own DKIM (BYODKIM).</p> </li> <li> <p>Update the key length that should be used for Easy DKIM.</p> </li> <li> <p>Change from using no DKIM authentication to using Easy DKIM.</p> </li> <li> <p>Change from using no DKIM authentication to using BYODKIM.</p> </li> <li> <p>Change from using Easy DKIM to using BYODKIM.</p> </li> <li> <p>Change from using BYODKIM to using Easy DKIM.</p> </li> </ul>',
      operationId: 'PutEmailIdentityDkimSigningAttributes',
    },
  })
