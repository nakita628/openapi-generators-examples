export const WebhookAckExample = {
  summary:
    'Respond with your out-of-band authentication decision: "proceed" to continue, "refused" to refuse',
  value: { authenticationDecision: { status: 'proceed' } },
} as const

export const PostBalancePlatformAuthenticationCreatedBalancePlatformAuthenticationCreatedAuthenticatedChallengeExample =
  {
    summary: 'Authentication successful (challenge flow)',
    description: 'Example webhook for a successful authentication (challenge flow)',
    value: {
      data: {
        authentication: {
          acsTransId: '6a4c1709-a42e-4c7f-96c7-1043adacfc97',
          challenge: { flow: 'OOB', lastInteraction: '2022-12-22T15:49:03+01:00' },
          challengeIndicator: '01',
          createdAt: '2022-12-22T15:45:03+01:00',
          deviceChannel: 'app',
          dsTransID: 'a3b86754-444d-46ca-95a2-ada351d3f42c',
          exemptionIndicator: 'lowValue',
          inPSD2Scope: true,
          messageCategory: 'payment',
          messageVersion: '2.2.0',
          riskScore: 0,
          threeDSServerTransID: '6edcc246-23ee-4e94-ac5d-8ae620bea7d9',
          transStatus: 'Y',
          type: 'challenge',
        },
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
        paymentInstrumentId: 'PI3227C223222B5BPCMFXD2XG',
        purchase: {
          date: '2022-12-22T15:49:03+01:00',
          merchantName: 'TeaShop_NL',
          originalAmount: { currency: 'EUR', value: 1000 },
        },
        status: 'authenticated',
      },
      environment: 'test',
      timestamp: '2022-12-22T15:42:03+01:00',
      type: 'balancePlatform.authentication.created',
    },
  } as const

export const PostBalancePlatformAuthenticationCreatedBalancePlatformAuthenticationCreatedAuthenticatedFrictionlessExample =
  {
    summary: 'Authentication successful (frictionless flow)',
    description: 'Example webhook for a successful authentication (frictionless flow)',
    value: {
      data: {
        authentication: {
          acsTransId: '6a4c1709-a42e-4c7f-96c7-1043adacfc97',
          challengeIndicator: '01',
          createdAt: '2022-12-22T15:45:03+01:00',
          deviceChannel: 'app',
          dsTransID: 'a3b86754-444d-46ca-95a2-ada351d3f42c',
          exemptionIndicator: 'lowValue',
          inPSD2Scope: true,
          messageCategory: 'payment',
          messageVersion: '2.2.0',
          riskScore: 0,
          threeDSServerTransID: '6edcc246-23ee-4e94-ac5d-8ae620bea7d9',
          transStatus: 'Y',
          type: 'frictionless',
        },
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
        paymentInstrumentId: 'PI3227C223222B5BPCMFXD2XG',
        purchase: {
          date: '2022-12-22T15:49:03+01:00',
          merchantName: 'TeaShop_NL',
          originalAmount: { currency: 'EUR', value: 1000 },
        },
        status: 'authenticated',
      },
      environment: 'test',
      timestamp: '2022-12-22T15:42:03+01:00',
      type: 'balancePlatform.authentication.created',
    },
  } as const

export const PostBalancePlatformAuthenticationCreatedBalancePlatformAuthenticationCreatedRejectedExample =
  {
    summary: 'Authentication rejected',
    description: 'Example webhook for a rejected authentication due to exceeded number of retries',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        id: 'a8fc7a40-6e48-498a-bdc2-494daf0f490a',
        authentication: {
          acsTransId: 'a8fc7a40-6e48-498a-bdc2-494daf0f490a',
          challenge: {
            flow: 'OTP_SMS',
            lastInteraction: '2023-01-19T17:37:13+01:00',
            phoneNumber: '******6789',
            resends: 0,
            retries: 2,
          },
          challengeIndicator: '01',
          createdAt: '2023-01-19T17:07:17+01:00',
          deviceChannel: 'app',
          dsTransID: '59de4e30-7f84-4a77-aaf8-1ca493092ef9',
          exemptionIndicator: 'noExemptionApplied',
          inPSD2Scope: false,
          messageCategory: 'payment',
          messageVersion: '2.2.0',
          threeDSServerTransID: '8bc0fdbd-5c8a-4bed-a171-9d10347e7798',
          transStatus: 'N',
          transStatusReason: '19',
          type: 'challenge',
        },
        paymentInstrumentId: 'PI3227C223222B5BPCMFXD2XG',
        purchase: {
          date: '2022-12-22T15:49:03+01:00',
          merchantName: 'TeaShop_NL',
          originalAmount: { currency: 'EUR', value: 1000 },
        },
        status: 'rejected',
      },
      environment: 'test',
      timestamp: '2022-12-22T15:42:03+01:00',
      type: 'balancePlatform.authentication.created',
    },
  } as const

export const PostBalancePlatformAuthenticationRelayedPostBalancePlatformAuthenticationRelayedExample =
  {
    summary: 'Out-of-band authentication relayed request webhook',
    description: 'Example webhook for an out-of-band authentication relayed request webhook',
    value: {
      id: '1ea64f8e-d1e1-4b9d-a3a2-3953e385b2c8',
      paymentInstrumentId: 'PI123ABCDEFGHIJKLMN45678',
      purchase: {
        date: '2025-03-06T15:17:55Z',
        merchantName: 'widgetsInc',
        originalAmount: { currency: 'EUR', value: 14548 },
      },
    },
  } as const
