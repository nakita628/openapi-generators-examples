export const PostACCOUNTCLOSEDAccountClosedExample = {
  summary: 'ACCOUNT_CLOSED example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-01T01:00:00+01:00',
    eventType: 'ACCOUNT_CLOSED',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      invalidFields: [
        {
          errorCode: 1,
          errorDescription: 'Field is missing',
          fieldType: {
            field: 'AccountHolderDetails.BusinessDetails.Shareholders.unknown',
            fieldName: 'unknown',
            shareholderCode: 'SH00001',
          },
        },
      ],
      pspReference: 'TSTPSPR0001',
      resultCode: 'Success',
      status: 'Closed',
    },
  },
} as const

export const PostACCOUNTCREATEDAccountCreatedExample = {
  summary: 'ACCOUNT_CREATED example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-01T01:00:00+01:00',
    eventType: 'ACCOUNT_CREATED',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      invalidFields: [
        {
          errorCode: 1,
          errorDescription: 'Field is missing',
          fieldType: {
            field: 'AccountHolderDetails.BusinessDetails.Shareholders.unknown',
            fieldName: 'unknown',
            shareholderCode: 'SH00001',
          },
        },
      ],
      pspReference: 'TSTPSPR0001',
      resultCode: 'Success',
      accountCode: 'AC0000000001',
      accountHolderCode: 'AHC00000001',
      description: 'account description',
      metadata: { MetaKey: 'MetaValue' },
      payoutSchedule: { nextScheduledPayout: '1970-01-02T01:00:00+01:00', schedule: 'DAILY' },
      status: 'Active',
    },
  },
} as const

export const PostACCOUNTFUNDSBELOWTHRESHOLDAccountFundsBelowThresholdExample = {
  summary: 'TRANSFER_FUNDS example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-01T01:00:00+01:00',
    eventType: 'TRANSFER_FUNDS',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      amount: { currency: 'EUR', value: 10 },
      destinationAccountCode: 'AC0000001D',
      invalidFields: [
        {
          errorCode: 1,
          errorDescription: 'Field is missing',
          fieldType: {
            field: 'AccountHolderDetails.BusinessDetails.Shareholders.unknown',
            fieldName: 'unknown',
            shareholderCode: 'SH00001',
          },
        },
      ],
      merchantReference: 'MRef#000001',
      sourceAccountCode: 'AC0000001S',
      status: { message: { code: '100', text: 'test message' }, statusCode: 'Success' },
      transferCode: 'TC0001',
    },
  },
} as const

export const PostACCOUNTHOLDERCREATEDAccountHolderCreatedBusinessesExample = {
  summary: 'ACCOUNT_HOLDER_CREATED for businesses example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-02T01:00:00+01:00',
    eventType: 'ACCOUNT_HOLDER_CREATED',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      invalidFields: [
        {
          errorCode: 1,
          errorDescription: 'Field is missing',
          fieldType: {
            field: 'AccountHolderDetails.BusinessDetails.Shareholders.unknown',
            fieldName: 'unknown',
            shareholderCode: 'SH00001',
          },
        },
      ],
      pspReference: 'TSTPSPR0001',
      resultCode: 'Success',
      accountCode: 'AC0000000001',
      accountHolderCode: 'AHC00000001',
      accountHolderDetails: {
        address: {
          city: 'Amsterdam',
          country: 'NL',
          houseNumberOrName: '96/A',
          postalCode: '1000AA',
          stateOrProvince: 'NH',
          street: 'Street',
        },
        bankAccountDetails: [
          {
            accountNumber: '00000000',
            accountType: 'checking',
            bankAccountName: 'Account name',
            bankAccountReference: 'Ref#000001',
            bankAccountUUID: '00000000-0000-0000-0000-000000000000',
            bankBicSwift: 'BSWFT',
            bankCity: 'Amsterdam',
            bankCode: '00000000',
            bankName: 'Bank Name Co',
            branchCode: '00000000',
            checkCode: '1234',
            countryCode: 'NL',
            currencyCode: 'EUR',
            iban: 'NL00NONE1234123412',
            ownerCity: 'Amsterdam',
            ownerCountryCode: 'NL',
            ownerDateOfBirth: '1981-02-27',
            ownerHouseNumberOrName: '32/B',
            ownerName: 'Owner Name',
            ownerNationality: 'NL',
            ownerPostalCode: '1000AA',
            ownerState: 'NH',
            ownerStreet: 'Owner Street',
            primaryAccount: false,
            taxId: 'OT#12345',
            urlForVerification: 'http://adyen.com',
          },
        ],
        businessDetails: {
          doingBusinessAs: 'Business name',
          legalBusinessName: 'Legal Business Co',
          registrationNumber: 'Reg#1234',
          shareholders: [
            {
              address: {
                city: 'Amsterdam',
                country: 'NL',
                houseNumberOrName: '96/A',
                postalCode: '1000AA',
                stateOrProvince: 'NH',
                street: 'Street',
              },
              email: 'contact@merchant.com',
              fullPhoneNumber: '+3112345678',
              name: { firstName: 'Firstname', infix: 'infix', lastName: 'Lastname' },
              personalData: {
                dateOfBirth: '1981-02-27',
                documentData: [
                  {
                    expirationDate: '2030-12-31',
                    issuerCountry: 'NL',
                    issuerState: 'NH',
                    number: 'ID#123456',
                    type: 'ID',
                  },
                ],
                nationality: 'NL',
              },
              phoneNumber: {
                phoneCountryCode: 'NL',
                phoneNumber: '858888138',
                phoneType: 'Landline',
              },
              shareholderCode: 'SH00001',
              shareholderReference: 'SHREF#0000001',
              webAddress: 'https://www.adyen.com/',
            },
          ],
          taxId: 'TaxID#1234',
        },
        email: 'contact@adyen.com',
        fullPhoneNumber: '+31858888138',
        individualDetails: {
          name: { firstName: 'Firstname', infix: 'infix', lastName: 'Lastname' },
          personalData: {
            dateOfBirth: '1981-02-27',
            documentData: [
              {
                expirationDate: '2030-12-31',
                issuerCountry: 'NL',
                issuerState: 'NH',
                number: 'ID#123456',
                type: 'ID',
              },
            ],
            nationality: 'NL',
          },
        },
        merchantCategoryCode: '1212',
        metadata: { MetaKey: 'MetaValue' },
        payoutInstrumentTokens: [
          {
            merchantAccount: 'MA000001',
            payoutInstrumentTokenCode: 'PIT000001',
            payoutInstrumentTokenType: 'CardToken',
            recurringDetailReference: 'RDR0000001',
            shopperReference: 'SR000001',
          },
        ],
        phoneNumber: { phoneCountryCode: 'NL', phoneNumber: '858888138', phoneType: 'Landline' },
        webAddress: 'https://adyen.com',
      },
      accountHolderStatus: {
        status: 'Active',
        statusReason: 'Reason of status',
        processingState: {
          disabled: true,
          disableReason: 'Reason for disabled status',
          processedFrom: { currency: 'EUR', value: 10 },
          processedTo: { currency: 'EUR', value: 100 },
          tierNumber: 2,
        },
        payoutState: {
          allowPayout: false,
          payoutLimit: { currency: 'EUR', value: 1000 },
          disabled: true,
          disableReason: 'Reason for disabled status',
          tierNumber: 2,
          notAllowedReason: 'Reason of not allowed',
        },
        events: [
          {
            event: 'InactivateAccount',
            executionDate: '2019-01-01T01:00:00+01:00',
            reason: 'Reason of event',
          },
        ],
      },
      description: 'Description for account holder',
      legalEntity: 'Business',
      primaryCurrency: 'EUR',
      verification: {
        accountHolder: {
          checks: [
            {
              type: 'IDENTITY_VERIFICATION',
              status: 'PENDING',
              summary: { kycCheckCode: 100, kycCheckDescription: 'KYC check summary description' },
              requiredFields: ['field.missing'],
            },
          ],
        },
        shareholders: [
          {
            checks: [
              {
                type: 'IDENTITY_VERIFICATION',
                status: 'PENDING',
                summary: {
                  kycCheckCode: 100,
                  kycCheckDescription: 'KYC check summary description',
                },
                requiredFields: ['field.missing'],
              },
            ],
            shareholderCode: 'SH000001',
          },
        ],
        bankAccounts: [
          {
            checks: [
              {
                type: 'IDENTITY_VERIFICATION',
                status: 'PENDING',
                summary: {
                  kycCheckCode: 100,
                  kycCheckDescription: 'KYC check summary description',
                },
                requiredFields: ['field.missing'],
              },
            ],
            bankAccountUUID: '00000000-0000-0000-0000-000000000000',
          },
        ],
      },
    },
  },
} as const

export const PostACCOUNTHOLDERCREATEDAccountHolderCreatedFailedExample = {
  summary: 'ACCOUNT_HOLDER_CREATED failed example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '1970-01-01T01:00:00+01:00',
    eventType: 'ACCOUNT_HOLDER_CREATED',
    executingUserKey: 'executing-user-key',
    live: false,
    mimeType: 'genericNotification',
    pspReference: 'TSTPSPR0001',
    content: {
      accountHolderCode: 'AH000001',
      accountState: {
        allowPayout: false,
        allowProcessing: false,
        disableReason: 'Reason for disabled status',
        disabled: true,
        stateDeadline: '1970-01-01T01:00:00+01:00',
        stateLimit: { amount: 100, currency: 'EUR' },
        stateType: 'Processing',
        tierNumber: 2,
      },
      amount: { currency: 'EUR', value: 10 },
      totalAmountBeforeLimit: { currency: 'EUR', value: 100 },
      transactionDate: '1970-01-01T01:00:00+01:00',
      transactionFailed: false,
    },
  },
} as const

export const PostACCOUNTHOLDERCREATEDAccountHolderCreatedIndividualsExample = {
  summary: 'ACCOUNT_HOLDER_CREATED for individuals example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-01T01:00:00+01:00',
    eventType: 'ACCOUNT_HOLDER_CREATED',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      invalidFields: [
        {
          errorCode: 1,
          errorDescription: 'Field is missing',
          fieldType: {
            field: 'AccountHolderDetails.BusinessDetails.Shareholders.unknown',
            fieldName: 'unknown',
            shareholderCode: 'SH00001',
          },
        },
      ],
      pspReference: 'TSTPSPR0001',
      resultCode: 'Success',
      accountCode: 'AC0000000001',
      accountHolderCode: 'AHC00000001',
      accountHolderDetails: {
        address: {
          city: 'Amsterdam',
          country: 'NL',
          houseNumberOrName: '96/A',
          postalCode: '1000AA',
          stateOrProvince: 'NH',
          street: 'Street',
        },
        bankAccountDetails: [
          {
            accountNumber: '00000000',
            accountType: 'checking',
            bankAccountName: 'Account name',
            bankAccountReference: 'Ref#000001',
            bankAccountUUID: '00000000-0000-0000-0000-000000000000',
            bankBicSwift: 'BSWFT',
            bankCity: 'Amsterdam',
            bankCode: '00000000',
            bankName: 'Bank Name Co',
            branchCode: '00000000',
            checkCode: '1234',
            countryCode: 'NL',
            currencyCode: 'EUR',
            iban: 'NL00NONE1234123412',
            ownerCity: 'Amsterdam',
            ownerCountryCode: 'NL',
            ownerDateOfBirth: '1981-02-27',
            ownerHouseNumberOrName: '32/B',
            ownerName: 'Owner Name',
            ownerNationality: 'NL',
            ownerPostalCode: '1000AA',
            ownerState: 'NH',
            ownerStreet: 'Owner Street',
            primaryAccount: false,
            taxId: 'OT#12345',
            urlForVerification: 'http://adyen.com',
          },
        ],
        email: 'contact@adyen.com',
        fullPhoneNumber: '+31858888138',
        individualDetails: {
          name: { firstName: 'Firstname', infix: 'infix', lastName: 'Lastname' },
          personalData: {
            dateOfBirth: '1981-02-27',
            documentData: [
              {
                expirationDate: '2030-12-31',
                issuerCountry: 'NL',
                issuerState: 'NH',
                number: 'ID#123456',
                type: 'ID',
              },
            ],
            nationality: 'NL',
          },
        },
        merchantCategoryCode: '1212',
        metadata: { MetaKey: 'MetaValue' },
        payoutInstrumentTokens: [
          {
            merchantAccount: 'MA000001',
            payoutInstrumentTokenCode: 'PIT000001',
            payoutInstrumentTokenType: 'CardToken',
            recurringDetailReference: 'RDR0000001',
            shopperReference: 'SR000001',
          },
        ],
        phoneNumber: { phoneCountryCode: 'NL', phoneNumber: '858888138', phoneType: 'Landline' },
        webAddress: 'https://adyen.com',
      },
      accountHolderStatus: {
        status: 'Active',
        statusReason: 'Reason of status',
        processingState: {
          disabled: true,
          disableReason: 'Reason for disabled status',
          processedFrom: { currency: 'EUR', value: 10 },
          processedTo: { currency: 'EUR', value: 100 },
          tierNumber: 2,
        },
        payoutState: {
          allowPayout: false,
          payoutLimit: { currency: 'EUR', value: 1000 },
          disabled: true,
          disableReason: 'Reason for disabled status',
          tierNumber: 2,
          notAllowedReason: 'Reason of not allowed',
        },
        events: [
          {
            event: 'InactivateAccount',
            executionDate: '2019-01-01T01:00:00+01:00',
            reason: 'Reason of event',
          },
        ],
      },
      description: 'Description for account holder',
      legalEntity: 'Individual',
      primaryCurrency: 'EUR',
      verification: {
        accountHolder: {
          checks: [
            {
              type: 'IDENTITY_VERIFICATION',
              status: 'PENDING',
              summary: { kycCheckCode: 100, kycCheckDescription: 'KYC check summary description' },
              requiredFields: ['field.missing'],
            },
          ],
        },
        bankAccounts: [
          {
            checks: [
              {
                type: 'IDENTITY_VERIFICATION',
                status: 'PENDING',
                summary: {
                  kycCheckCode: 100,
                  kycCheckDescription: 'KYC check summary description',
                },
                requiredFields: ['field.missing'],
              },
            ],
            bankAccountUUID: '00000000-0000-0000-0000-000000000000',
          },
        ],
      },
    },
  },
} as const

export const PostACCOUNTHOLDERPAYOUTAccountHolderPayoutFailedExample = {
  summary: 'ACCOUNT_HOLDER_PAYOUT failed example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-01T01:00:00+01:00',
    eventType: 'ACCOUNT_HOLDER_PAYOUT',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      accountCode: 'AC00000001',
      accountHolderCode: 'AH00000001',
      amounts: [{ currency: 'EUR', value: 10 }],
      bankAccountDetail: {
        accountNumber: '00000000',
        accountType: 'checking',
        bankAccountName: 'Account name',
        bankAccountReference: 'Ref#000001',
        bankAccountUUID: '00000000-0000-0000-0000-000000000000',
        bankBicSwift: 'BSWFT',
        bankCity: 'Amsterdam',
        bankCode: '00000000',
        bankName: 'Bank Name Co',
        branchCode: '00000000',
        checkCode: '1234',
        countryCode: 'NL',
        currencyCode: 'EUR',
        iban: 'NL00NONE1234123412',
        ownerCity: 'Amsterdam',
        ownerCountryCode: 'NL',
        ownerDateOfBirth: '1981-02-27',
        ownerHouseNumberOrName: '32/B',
        ownerName: 'Owner Name',
        ownerNationality: 'NL',
        ownerPostalCode: '1000AA',
        ownerState: 'NH',
        ownerStreet: 'Owner Street',
        primaryAccount: false,
        taxId: 'OT#12345',
        urlForVerification: 'http://adyen.com',
      },
      description: 'description of payout',
      invalidFields: [
        {
          errorCode: 1,
          errorDescription: 'Field is missing',
          fieldType: {
            field: 'AccountHolderDetails.BusinessDetails.Shareholders.unknown',
            fieldName: 'unknown',
            shareholderCode: 'SH00001',
          },
        },
      ],
      merchantReference: 'MRef#00000001',
      status: {
        message: {
          code: '10_069',
          text: 'Payout has been failed for account seller1. Details: Payout has been rejected by the beneficiary bank.',
        },
        statusCode: 'Failed',
      },
    },
  },
} as const

export const PostACCOUNTHOLDERPAYOUTAccountHolderPayoutInitiatedExample = {
  summary: 'ACCOUNT_HOLDER_PAYOUT initiated example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-01T01:00:00+01:00',
    eventType: 'ACCOUNT_HOLDER_PAYOUT',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      accountCode: 'AC00000001',
      accountHolderCode: 'AH00000001',
      amounts: [{ currency: 'EUR', value: 10 }],
      bankAccountDetail: {
        accountNumber: '00000000',
        accountType: 'checking',
        bankAccountName: 'Account name',
        bankAccountReference: 'Ref#000001',
        bankAccountUUID: '00000000-0000-0000-0000-000000000000',
        bankBicSwift: 'BSWFT',
        bankCity: 'Amsterdam',
        bankCode: '00000000',
        bankName: 'Bank Name Co',
        branchCode: '00000000',
        checkCode: '1234',
        countryCode: 'NL',
        currencyCode: 'EUR',
        iban: 'NL00NONE1234123412',
        ownerCity: 'Amsterdam',
        ownerCountryCode: 'NL',
        ownerDateOfBirth: '1981-02-27',
        ownerHouseNumberOrName: '32/B',
        ownerName: 'Owner Name',
        ownerNationality: 'NL',
        ownerPostalCode: '1000AA',
        ownerState: 'NH',
        ownerStreet: 'Owner Street',
        primaryAccount: false,
        taxId: 'OT#12345',
        urlForVerification: 'http://adyen.com',
      },
      description: 'description of payout',
      invalidFields: [
        {
          errorCode: 1,
          errorDescription: 'Field is missing',
          fieldType: {
            field: 'AccountHolderDetails.BusinessDetails.Shareholders.unknown',
            fieldName: 'unknown',
            shareholderCode: 'SH00001',
          },
        },
      ],
      merchantReference: 'MRef#00000001',
      status: { message: { code: '100', text: 'test message' }, statusCode: 'Initiated' },
    },
  },
} as const

export const PostACCOUNTHOLDERSTATUSCHANGEAccountHolderStatusChangeExample = {
  summary: 'ACCOUNT_HOLDER_STATUS_CHANGE example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-02T01:00:00+01:00',
    eventType: 'ACCOUNT_HOLDER_STATUS_CHANGE',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      accountHolderCode: 'AH000001',
      oldStatus: {
        status: 'Active',
        statusReason: 'Reason of status',
        processingState: {
          disabled: true,
          disableReason: 'Reason for disabled status',
          processedFrom: { currency: 'EUR', value: 10 },
          processedTo: { currency: 'EUR', value: 100 },
          tierNumber: 2,
        },
        payoutState: {
          allowPayout: false,
          payoutLimit: { currency: 'EUR', value: 1000 },
          disabled: true,
          disableReason: 'Reason for disabled status',
          tierNumber: 2,
          notAllowedReason: 'Reason of not allowed',
        },
        events: [],
      },
      newStatus: {
        status: 'Active',
        statusReason: 'Reason of status',
        processingState: {
          disabled: true,
          disableReason: 'Reason for disabled status',
          processedFrom: { currency: 'EUR', value: 10 },
          processedTo: { currency: 'EUR', value: 100 },
          tierNumber: 2,
        },
        payoutState: {
          allowPayout: false,
          payoutLimit: { currency: 'EUR', value: 1000 },
          disabled: true,
          disableReason: 'Reason for disabled status',
          tierNumber: 2,
          notAllowedReason: 'Reason of not allowed',
        },
        events: [
          {
            AccountEvent: {
              event: 'InactivateAccount',
              executionDate: '2019-01-01T01:00:00+01:00',
              reason: 'Reason of event',
            },
          },
        ],
      },
      reason: 'status change reason',
      invalidFields: [
        {
          errorCode: 1,
          errorDescription: 'Field is missing',
          fieldType: {
            field: 'AccountHolderDetails.BusinessDetails.Shareholders.unknown',
            fieldName: 'unknown',
            shareholderCode: 'SH00001',
          },
        },
      ],
    },
  },
} as const

export const PostACCOUNTHOLDERSTORESTATUSCHANGEAccountHolderStoreStatusChangeExample = {
  summary: 'ACCOUNT_HOLDER_STORE_STATUS_CHANGE example',
  value: {
    eventDate: '2019-12-16T10:38:15+01:00',
    eventType: 'ACCOUNT_HOLDER_STORE_STATUS_CHANGE',
    executingUserKey: 'Store Status Update',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      accountHolderCode: 'AH000001',
      store: 'x00x00x00-xx00-0xx0-x000-00xx00xx000000',
      storeReference: 'Ref#000001',
      oldStatus: 'Pending',
      newStatus: 'Active',
      reason: 'Store was successfully set up',
    },
  },
} as const

export const PostACCOUNTHOLDERUPCOMINGDEADLINEAccountHolderUpcomingDeadlineExample = {
  summary: 'ACCOUNT_HOLDER_UPCOMING_DEADLINE example',
  value: {
    eventDate: '2019-09-25T09:52:28+02:00',
    eventType: 'ACCOUNT_HOLDER_UPCOMING_DEADLINE',
    live: false,
    pspReference: '9315693979482563',
    content: {
      accountHolderCode: 'testD47',
      event: 'InactivateAccount',
      executionDate: '2019-10-11',
      reason: 'Processed more than GBP 5000.00 or equivalent, deadline triggered',
    },
  },
} as const

export const PostACCOUNTHOLDERUPDATEDAccountHolderUpdatedExample = {
  summary: 'ACCOUNT CLOSED example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-01T01:00:00+01:00',
    eventType: 'ACCOUNT_CLOSED',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      invalidFields: [
        {
          errorCode: 1,
          errorDescription: 'Field is missing',
          fieldType: {
            field: 'AccountHolderDetails.BusinessDetails.Shareholders.unknown',
            fieldName: 'unknown',
            shareholderCode: 'SH00001',
          },
        },
      ],
      pspReference: 'TSTPSPR0001',
      resultCode: 'Success',
      status: 'Closed',
    },
  },
} as const

export const PostACCOUNTHOLDERVERIFICATIONAccountHolderVerificationExample = {
  summary: 'ACCOUNT_HOLDER_VERIFICATION example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-01T01:00:00+01:00',
    eventType: 'ACCOUNT_HOLDER_VERIFICATION',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      accountHolderCode: 'AH0000001',
      payoutMethodCode: '00000000-0000-0000-0000-000000000000',
      kycCheckStatusData: {
        type: 'IDENTITY_VERIFICATION',
        status: 'PENDING',
        summary: { kycCheckCode: 100, kycCheckDescription: 'KYC check summary description' },
        requiredFields: ['field.missing'],
      },
      shareholderCode: 'SH00000001',
    },
  },
} as const

export const PostACCOUNTUPDATEDAccountUpdatedExample = {
  summary: 'ACCOUNT_UPDATED example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-01T01:00:00+01:00',
    eventType: 'ACCOUNT_UPDATED',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      invalidFields: [
        {
          errorCode: 1,
          errorDescription: 'Field is missing',
          fieldType: {
            field: 'AccountHolderDetails.BusinessDetails.Shareholders.unknown',
            fieldName: 'unknown',
            shareholderCode: 'SH00001',
          },
        },
      ],
      pspReference: 'TSTPSPR0001',
      resultCode: 'Success',
      accountCode: 'AC0000000001',
      description: 'account description',
      metadata: { MetaKey: 'MetaValue' },
      payoutSchedule: { nextScheduledPayout: '1970-01-02T01:00:00+01:00', schedule: 'DAILY' },
    },
  },
} as const

export const PostBENEFICIARYSETUPBeneficiarySetupExample = {
  summary: 'BENEFICIARY_SETUP example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-01T01:00:00+01:00',
    eventType: 'BENEFICIARY_SETUP',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      destinationAccountCode: 'AC00000001D',
      destinationAccountHolderCode: 'AH00000001D',
      invalidFields: [
        {
          errorCode: 1,
          errorDescription: 'Field is missing',
          fieldType: {
            field: 'AccountHolderDetails.BusinessDetails.Shareholders.unknown',
            fieldName: 'unknown',
            shareholderCode: 'SH00001',
          },
        },
      ],
      merchantReference: 'MRef#000000001',
      sourceAccountCode: 'AC0000001S',
      sourceAccountHolderCode: 'AH000000001S',
      transferDate: '1970-01-01T01:00:00+01:00',
    },
  },
} as const

export const PostCOMPENSATENEGATIVEBALANCECompensateNegativeBalanceExample = {
  summary: 'COMPENSATE_NEGATIVE_BALANCE example',
  value: {
    eventType: 'COMPENSATE_NEGATIVE_BALANCE',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      records: [
        {
          accountCode: 'AC000001',
          amount: { currency: 'EUR', value: 10 },
          transferDate: '1970-01-01T01:00:00+01:00',
        },
      ],
    },
  },
} as const

export const PostDIRECTDEBITINITIATEDDirectDebitInitiatedExample = {
  summary: 'DIRECT_DEBIT_INITIATED example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-01T01:00:00+01:00',
    eventType: 'TRANSFER_FUNDS',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      amount: { currency: 'EUR', value: 10 },
      destinationAccountCode: 'AC0000001D',
      invalidFields: [
        {
          errorCode: 1,
          errorDescription: 'Field is missing',
          fieldType: {
            field: 'AccountHolderDetails.BusinessDetails.Shareholders.unknown',
            fieldName: 'unknown',
            shareholderCode: 'SH00001',
          },
        },
      ],
      merchantReference: 'MRef#000001',
      sourceAccountCode: 'AC0000001S',
      status: { message: { code: '100', text: 'test message' }, statusCode: 'Success' },
      transferCode: 'TC0001',
    },
  },
} as const

export const PostPAYMENTFAILUREPaymentFailureExample = {
  summary: 'TRANSFER_FUNDS example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-01T01:00:00+01:00',
    eventType: 'TRANSFER_FUNDS',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      amount: { currency: 'EUR', value: 10 },
      destinationAccountCode: 'AC0000001D',
      invalidFields: [
        {
          errorCode: 1,
          errorDescription: 'Field is missing',
          fieldType: {
            field: 'AccountHolderDetails.BusinessDetails.Shareholders.unknown',
            fieldName: 'unknown',
            shareholderCode: 'SH00001',
          },
        },
      ],
      merchantReference: 'MRef#000001',
      sourceAccountCode: 'AC0000001S',
      status: { message: { code: '100', text: 'test message' }, statusCode: 'Success' },
      transferCode: 'TC0001',
    },
  },
} as const

export const PostREFUNDFUNDSTRANSFERRefundFundsTransferExample = {
  summary: 'TRANSFER_FUNDS example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-01T01:00:00+01:00',
    eventType: 'TRANSFER_FUNDS',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      amount: { currency: 'EUR', value: 10 },
      destinationAccountCode: 'AC0000001D',
      invalidFields: [
        {
          errorCode: 1,
          errorDescription: 'Field is missing',
          fieldType: {
            field: 'AccountHolderDetails.BusinessDetails.Shareholders.unknown',
            fieldName: 'unknown',
            shareholderCode: 'SH00001',
          },
        },
      ],
      merchantReference: 'MRef#000001',
      sourceAccountCode: 'AC0000001S',
      status: { message: { code: '100', text: 'test message' }, statusCode: 'Success' },
      transferCode: 'TC0001',
    },
  },
} as const

export const PostREPORTAVAILABLEReportAvailableExample = {
  summary: 'TRANSFER_FUNDS example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-01T01:00:00+01:00',
    eventType: 'TRANSFER_FUNDS',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      amount: { currency: 'EUR', value: 10 },
      destinationAccountCode: 'AC0000001D',
      invalidFields: [
        {
          errorCode: 1,
          errorDescription: 'Field is missing',
          fieldType: {
            field: 'AccountHolderDetails.BusinessDetails.Shareholders.unknown',
            fieldName: 'unknown',
            shareholderCode: 'SH00001',
          },
        },
      ],
      merchantReference: 'MRef#000001',
      sourceAccountCode: 'AC0000001S',
      status: { message: { code: '100', text: 'test message' }, statusCode: 'Success' },
      transferCode: 'TC0001',
    },
  },
} as const

export const PostSCHEDULEDREFUNDSScheduledRefundsExample = {
  summary: 'SCHEDULED_REFUNDS example',
  value: {
    eventType: 'SCHEDULED_REFUNDS',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      accountCode: 'AC000001',
      accountHolderCode: 'AH000001',
      lastPayout: {
        amount: { currency: 'EUR', value: 10 },
        bankAccountDetail: {
          accountNumber: '00000000',
          accountType: 'checking',
          bankAccountName: 'Account name',
          bankAccountUUID: '00000000-0000-0000-0000-000000000000',
          bankBicSwift: 'BSWFT',
          bankCity: 'Amsterdam',
          bankCode: '00000000',
          bankName: 'Bank Name Co',
          branchCode: '00000000',
          checkCode: '1234',
          countryCode: 'NL',
          currencyCode: 'EUR',
          iban: 'NL00NONE1234123412',
          ownerCity: 'Amsterdam',
          ownerCountryCode: 'NL',
          ownerDateOfBirth: '1981-02-27',
          ownerHouseNumberOrName: '32/B',
          ownerName: 'Owner Name',
          ownerNationality: 'NL',
          ownerPostalCode: '1000AA',
          ownerState: 'NH',
          ownerStreet: 'Owner Street',
          primaryAccount: false,
          taxId: 'OT#12345',
          urlForVerification: 'http://adyen.com',
        },
        captureMerchantReference: 'MRef0000001C',
        capturePspReference: 'TSTPSPR00000001C',
        creationDate: '1970-01-01T01:00:00+01:00',
        description: 'transaction description',
        destinationAccountCode: 'AC0000001D',
        disputePspReference: 'TSTPSPR00000000D',
        disputeReasonCode: 'DRC001',
        merchantReference: 'MRef#00000001',
        paymentPspReference: 'TSTPSPR0000000PO',
        payoutPspReference: 'TSTPSPR000000PI',
        pspReference: 'TSTPSPR000000001',
        sourceAccountCode: 'AC00000001S',
        transactionStatus: 'Debited',
        transferCode: 'TC0001',
      },
      refundResults: [
        {
          originalTransaction: {
            amount: { currency: 'EUR', value: 10 },
            bankAccountDetail: {
              accountNumber: '00000000',
              accountType: 'checking',
              bankAccountName: 'Account name',
              bankAccountUUID: '00000000-0000-0000-0000-000000000000',
              bankBicSwift: 'BSWFT',
              bankCity: 'Amsterdam',
              bankCode: '00000000',
              bankName: 'Bank Name Co',
              branchCode: '00000000',
              checkCode: '1234',
              countryCode: 'NL',
              currencyCode: 'EUR',
              iban: 'NL00NONE1234123412',
              ownerCity: 'Amsterdam',
              ownerCountryCode: 'NL',
              ownerDateOfBirth: '1981-02-27',
              ownerHouseNumberOrName: '32/B',
              ownerName: 'Owner Name',
              ownerNationality: 'NL',
              ownerPostalCode: '1000AA',
              ownerState: 'NH',
              ownerStreet: 'Owner Street',
              primaryAccount: false,
              taxId: 'OT#12345',
              urlForVerification: 'http://adyen.com',
            },
            captureMerchantReference: 'MRef0000001C',
            capturePspReference: 'TSTPSPR00000001C',
            creationDate: '1970-01-01T01:00:00+01:00',
            description: 'transaction description',
            destinationAccountCode: 'AC0000001D',
            disputePspReference: 'TSTPSPR00000000D',
            disputeReasonCode: 'DRC001',
            merchantReference: 'MRef#00000001',
            paymentPspReference: 'TSTPSPR0000000PO',
            payoutPspReference: 'TSTPSPR000000PI',
            pspReference: 'TSTPSPR000000001',
            sourceAccountCode: 'AC00000001S',
            transactionStatus: 'Debited',
            transferCode: 'TC0001',
          },
          pspReference: 'TSTPSPR00000001',
          response: 'response',
        },
      ],
    },
  },
} as const

export const PostTRANSFERFUNDSTransferFundsExample = {
  summary: 'TRANSFER_FUNDS example',
  value: {
    error: { errorCode: '000', message: 'test error message' },
    eventDate: '2019-01-01T01:00:00+01:00',
    eventType: 'TRANSFER_FUNDS',
    executingUserKey: 'executing-user-key',
    live: false,
    pspReference: 'TSTPSPR0001',
    content: {
      amount: { currency: 'EUR', value: 10 },
      destinationAccountCode: 'AC0000001D',
      invalidFields: [
        {
          errorCode: 1,
          errorDescription: 'Field is missing',
          fieldType: {
            field: 'AccountHolderDetails.BusinessDetails.Shareholders.unknown',
            fieldName: 'unknown',
            shareholderCode: 'SH00001',
          },
        },
      ],
      merchantReference: 'MRef#000001',
      sourceAccountCode: 'AC0000001S',
      status: { message: { code: '100', text: 'test message' }, statusCode: 'Success' },
      transferCode: 'TC0001',
    },
  },
} as const
