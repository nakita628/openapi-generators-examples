export const Generic400Example = {
  summary: 'Response code 400. Bad Request.',
  value: { status: 400, errorCode: '702', message: 'Unexpected input: I', errorType: 'validation' },
} as const

export const PostConfirmThirdPartyConfirmThirdPartyExample = {
  summary: 'Confirm a payout',
  description: 'Confirm a previously submitted payout',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT', originalReference: '9913140798220028' },
} as const

export const PostConfirmThirdPartyConfirmThirdParty200Example = {
  summary: "Example response for request 'confirmThirdParty'",
  value: { pspReference: '991617894325358C', response: '[payout-confirm-received]' },
} as const

export const PostDeclineThirdPartyDeclineThirdPartyExample = {
  summary: 'Cancel a payout',
  description: 'Cancel a previously submitted payout',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT', originalReference: '9913140798220028' },
} as const

export const PostDeclineThirdPartyDeclineThirdParty200Example = {
  summary: "Example response for request 'declineThirdParty'",
  value: { pspReference: '991617894325360J', response: '[payout-decline-received]' },
} as const

export const PostPayoutPayoutB2cExample = {
  summary: 'Instant card payout (B2C)',
  description: 'Pay out to your sellers, customers, freelancers, etc',
  value: {
    amount: { value: 2500, currency: 'USD' },
    card: {
      number: '4111111111111111',
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'John Smith',
    },
    billingAddress: {
      houseNumberOrName: '121',
      street: 'Brannan Street',
      city: 'Beverly Hills',
      postalCode: '90210',
      stateOrProvince: 'CA',
      country: 'US',
    },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'P9999999999999999',
    shopperName: { firstName: 'John', lastName: 'Smith' },
  },
} as const

export const PostPayoutPayoutP2pExample = {
  summary: 'Instant card payout (P2P)',
  description: 'Facilitate the transfer of money between two individuals',
  value: {
    amount: { value: 2500, currency: 'USD' },
    card: {
      number: '4111111111111111',
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'John Smith',
    },
    billingAddress: {
      houseNumberOrName: '121',
      street: 'Brannan Street',
      city: 'Beverly Hills',
      postalCode: '90210',
      stateOrProvince: 'CA',
      country: 'US',
    },
    fundSource: {
      additionalData: { fundingSource: 'DEBIT' },
      billingAddress: {
        houseNumberOrName: '121',
        street: 'Brannan Street',
        city: 'Beverly Hills',
        postalCode: '90210',
        stateOrProvince: 'CA',
        country: 'US',
      },
      card: {
        expiryMonth: '03',
        expiryYear: '2030',
        holderName: 'Payer Name',
        number: '4400000000000008',
      },
      shopperName: { firstName: 'Payer', lastName: 'Name' },
    },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'P9999999999999999',
    shopperName: { firstName: 'John', lastName: 'Smith' },
  },
} as const

export const PostStoreDetailStoreDetail200Example = {
  summary: "Example response for request 'storeDetail'",
  value: {
    pspReference: '991617894326362D',
    recurringDetailReference: '9916178936754752',
    resultCode: 'Success',
  },
} as const
