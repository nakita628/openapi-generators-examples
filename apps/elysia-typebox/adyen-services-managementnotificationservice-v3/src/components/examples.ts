export const PostMerchantCreatedMerchantCreatedExample = {
  summary: 'Merchant account created',
  description: 'Example webhook when a merchant account was created',
  value: {
    type: 'merchant.created',
    environment: 'test',
    createdAt: '2022-08-12T10:50:01+02:00',
    data: {
      capabilities: {
        sendToTransferInstrument: { requested: true, requestedLevel: 'notApplicable' },
      },
      companyId: 'YOUR_COMPANY_ID',
      merchantId: 'MC3224X22322535GH8D537TJR',
      status: 'PreActive',
    },
  },
} as const

export const PostMerchantUpdatedMerchantUpdatedValidExample = {
  summary: 'Merchant account verified',
  description: 'Example webhook when verification is succesful',
  value: {
    type: 'merchant.updated',
    environment: 'test',
    createdAt: '2022-09-20T13:42:31+02:00',
    data: {
      capabilities: {
        receivePayments: {
          allowed: true,
          requested: true,
          requestedLevel: 'notApplicable',
          verificationStatus: 'valid',
        },
      },
      legalEntityId: 'LE322KH223222F5GNNW694PZN',
      merchantId: 'YOUR_MERCHANT_ID',
      status: 'PreActive',
    },
  },
} as const

export const PostMerchantUpdatedMerchantUpdatedWithErrorsExample = {
  summary: 'Merchant account verification failed',
  description: 'Example webhook when verification fails',
  value: {
    type: 'merchant.updated',
    environment: 'test',
    createdAt: '2022-09-20T13:41:12+02:00',
    data: {
      capabilities: {
        receivePayments: {
          allowed: false,
          requested: true,
          requestedLevel: 'notApplicable',
          problems: [
            {
              entity: { id: 'LE322KH223222F5GNNW694PZN', type: 'LegalEntity' },
              verificationErrors: [
                {
                  code: '2_8064',
                  message: "'UBO through ownership' was missing.",
                  remediatingActions: [
                    {
                      code: '2_123',
                      message:
                        "Add 'organization.entityAssociations' of type 'uboThroughOwnership' to legal entity",
                    },
                  ],
                  type: 'dataMissing',
                },
                {
                  code: '1_30',
                  message: "Individual details couldn't be verified",
                  remediatingActions: [{ code: '1_300', message: 'Update individual details' }],
                  subErrors: [
                    {
                      code: '1_3000',
                      message: "The user couldn't be verified",
                      remediatingActions: [
                        { code: '1_300', message: 'Update individual details' },
                        { code: '1_301', message: 'Upload an ID document' },
                      ],
                      type: 'invalidInput',
                    },
                  ],
                  type: 'invalidInput',
                },
              ],
            },
          ],
          verificationStatus: 'invalid',
        },
      },
      legalEntityId: 'LE322KH223222F5GNNW694PZN',
      merchantId: 'YOUR_MERCHANT_ID',
      status: 'PreActive',
    },
  },
} as const

export const PostPaymentMethodCreatedPaymentMethodCreatedExample = {
  summary: 'Payment method Visa created',
  value: {
    createdAt: '2022-01-24T14:59:11+01:00',
    data: {
      id: 'PM3224R223224K5FH4M2K9B86',
      merchantId: 'MERCHANT_ACCOUNT',
      status: 'success',
      storeId: 'ST322LJ223223K5F4SQNR9XL5',
      type: 'visa',
    },
    environment: 'test',
    type: 'paymentMethod.created',
  },
} as const
