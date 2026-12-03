export const Generic400Example = {
  summary: 'Response code 400. Bad Request.',
  value: { status: 400, errorCode: '702', message: 'Unexpected input: I', errorType: 'validation' },
} as const

export const Generic403Example = {
  summary: 'Response code 403. Forbidden.',
  value: {
    status: 403,
    errorCode: '10_003',
    message: 'Failed to authorize user',
    errorType: 'security',
  },
} as const

export const PostCheckAccountHolderBasicExample = {
  summary: 'Check the account holder.',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER', accountStateType: 'Processing', tier: '2' },
} as const

export const PostCloseAccountCloseAccountExample = {
  summary: 'Close an account',
  value: { accountCode: 'CODE_OF_ACCOUNT' },
} as const

export const PostCloseAccountHolderBasicExample = {
  summary: 'Close an account holder',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER' },
} as const

export const PostCreateAccountBasicExample = {
  summary: 'Add an account to an account holder',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER' },
} as const

export const PostCreateAccountHolderBusinessExample = {
  summary: 'Create business account holder',
  value: {
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      address: { country: 'US' },
      businessDetails: {
        doingBusinessAs: 'Real Good Restaurant',
        legalBusinessName: 'Real Good Restaurant Inc.',
        shareholders: [
          {
            shareholderType: 'Controller',
            name: { firstName: 'John', lastName: 'Carpenter' },
            address: { country: 'NL' },
            email: 'testshareholder@email.com',
          },
        ],
      },
      email: 'test@email.com',
      webAddress: 'https://www.your-website.com',
    },
    legalEntity: 'Business',
  },
} as const

export const PostCreateAccountHolderBusiness200Example = {
  summary: 'Business account holder created',
  value: {
    pspReference: 'ALPHANUMERIC_UNIQUE_RESPONSE_REFERENCE',
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      address: { country: 'US' },
      bankAccountDetails: [],
      businessDetails: {
        doingBusinessAs: 'Real Good Restaurant',
        legalBusinessName: 'Real Good Restaurant Inc.',
        shareholders: [
          {
            address: { country: 'NL' },
            email: 'testshareholder@email.com',
            name: { firstName: 'John', lastName: 'Carpenter' },
            shareholderCode: 'SHAREHOLDER_CODE',
            shareholderType: 'Controller',
          },
        ],
      },
      email: 'test@email.com',
      merchantCategoryCode: 'MCC_DEFAULT_VALUE',
      payoutMethods: [],
      webAddress: 'https://www.your-website.com',
    },
    accountHolderStatus: {
      status: 'Active',
      processingState: {
        disabled: false,
        processedFrom: { currency: 'USD', value: 0 },
        processedTo: { currency: 'USD', value: 0 },
        tierNumber: 0,
      },
      payoutState: {
        allowPayout: true,
        payoutLimit: { currency: 'USD', value: 0 },
        disabled: false,
        tierNumber: 0,
      },
      events: [],
    },
    legalEntity: 'Business',
    invalidFields: [],
    verification: {},
  },
} as const

export const PostCreateAccountHolderIndividualExample = {
  summary: 'Create individual account holder',
  value: {
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      email: 'tim@green.com',
      individualDetails: { name: { firstName: 'Tim', lastName: 'Green' } },
      address: { country: 'US' },
      webAddress: 'https://www.your-website.com',
    },
    legalEntity: 'Individual',
  },
} as const

export const PostCreateAccountHolderIndividual200Example = {
  summary: 'Individual account holder created',
  value: {
    pspReference: 'ALPHANUMERIC_UNIQUE_RESPONSE_REFERENCE',
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      address: { country: 'US' },
      bankAccountDetails: [],
      email: 'tim@green.com',
      individualDetails: { name: { firstName: 'Tim', lastName: 'Green' } },
      merchantCategoryCode: '5045',
      payoutMethods: [],
      webAddress: 'https://www.your-website.com',
    },
    accountHolderStatus: {
      status: 'Active',
      processingState: {
        disabled: false,
        processedFrom: { currency: 'USD', value: 0 },
        processedTo: { currency: 'USD', value: 0 },
        tierNumber: 0,
      },
      payoutState: {
        allowPayout: true,
        payoutLimit: { currency: 'USD', value: 0 },
        disabled: false,
        tierNumber: 0,
      },
      events: [],
    },
    legalEntity: 'Individual',
    invalidFields: [],
    verification: {},
  },
} as const

export const PostDeleteBankAccountsBasicExample = {
  summary: 'Delete bank accounts',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    bankAccountUUIDs: ['eeb6ed22-3bae-483c-83b9-bc2097a75d40'],
  },
} as const

export const PostDeleteLegalArrangementsArrangementsExample = {
  summary: 'Delete legal arrangements',
  description: 'Example request for deleting legal arrangements',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    legalArrangements: [{ legalArrangementCode: 'cdf92f5a-a114-4ce6-8f19-c3f6ec83141c' }],
  },
} as const

export const PostDeleteLegalArrangementsArrangements200Example = {
  summary: 'Legal arrangement deleted',
  value: { invalidFields: [], pspReference: '8816080397613514' },
} as const

export const PostDeleteLegalArrangementsArrangements400Example = {
  summary: 'Response code 400. Bad Request.',
  value: {
    invalidFields: [
      {
        errorCode: 34,
        errorDescription:
          "An invalid legalArrangementCode code is provided for value 'cdf92f5a-a114-4ce6-8f19-c3f6ec83141c'",
        fieldType: {
          field: 'AccountHolderDetails.LegalArrangements.legalArrangementCode',
          fieldName: 'legalArrangementCode',
        },
      },
    ],
    pspReference: '9916613322577326',
  },
} as const

export const PostDeleteLegalArrangementsEntitiesExample = {
  summary: 'Delete legal arrangement entities',
  description: 'Example request for deleting legal arrangement entities',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    legalArrangements: [
      {
        legalArrangementCode: 'cdf92f5a-a114-4ce6-8f19-c3f6ec83141c',
        legalArrangementEntityCodes: ['755881d3-d6b0-4b34-8ace-1caceb8add63'],
      },
    ],
  },
} as const

export const PostDeleteLegalArrangementsEntities200Example = {
  summary: 'Legal arrangement entities deleted',
  value: { invalidFields: [], pspReference: '8816080397613514' },
} as const

export const PostDeleteLegalArrangementsEntities400Example = {
  summary: 'Response code 400. Bad Request.',
  value: {
    invalidFields: [
      {
        errorCode: 34,
        errorDescription:
          "An invalid legalArrangementEntityCode code is provided for value 'c92bb932-4867-4cef-bf9d-4ecde37745cf'",
        fieldType: {
          field:
            'AccountHolderDetails.LegalArrangements.LegalArrangementsEntities.legalArrangementEntityCode',
          fieldName: 'legalArrangementEntityCode',
        },
      },
    ],
    pspReference: '9916613324987358',
  },
} as const

export const PostDeletePayoutMethodsBasicExample = {
  summary: 'Delete a payout method',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    payoutMethodCodes: ['34b6ed22-3bae-483c-83b9-bc2097a75d40'],
  },
} as const

export const PostDeleteShareholdersBasicExample = {
  summary: 'Delete shareholders',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    shareholderCodes: ['9188218c-576e-4cbe-8e86-72722f453920'],
  },
} as const

export const PostGetAccountHolderAccountCodeExample = {
  summary: 'Get an account holder',
  value: { accountCode: 'CODE_OF_ACCOUNT' },
} as const

export const PostGetAccountHolderAccountHolderCodeExample = {
  summary: 'Get an account holder for the account',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER' },
} as const

export const PostGetTaxFormBasicExample = {
  summary: 'Get a tax form',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER', formType: '1099-K', year: 2020 },
} as const

export const PostGetUploadedDocumentsBasicExample = {
  summary: 'Get uploaded documents',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER', bankAccountUUID: 'EXAMPLE_UUID' },
} as const

export const PostSuspendAccountHolderBasicExample = {
  summary: 'Suspend an account holder',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER' },
} as const

export const PostUnSuspendAccountHolderBasicExample = {
  summary: 'Unsuspend an account holder',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER' },
} as const

export const PostUpdateAccountBasicExample = {
  summary: 'Set a payout schedule',
  value: {
    accountCode: 'CODE_OF_ACCOUNT',
    payoutSchedule: { schedule: 'WEEKLY', action: 'CLOSE' },
  },
} as const

export const PostUpdateAccountHolderAddShareholdersExample = {
  summary: 'Add shareholders',
  value: {
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      businessDetails: {
        shareholders: [
          {
            shareholderType: 'Controller',
            name: { firstName: 'Shelly', lastName: 'Eller' },
            address: {
              city: 'San Francisco',
              country: 'US',
              houseNumberOrName: '274',
              postalCode: '94107',
              stateOrProvince: 'CA',
              street: 'Brannan',
            },
            email: 'testshareholder2@email.com',
            personalData: {
              dateOfBirth: '1970-01-01',
              documentData: [{ number: '1234567890', type: 'ID' }],
            },
          },
        ],
        taxId: '123456789',
      },
      email: 'test@email.com',
      fullPhoneNumber: '+14154890281',
      webAddress: 'http://www.accountholderwebsite.com',
    },
  },
} as const

export const PostUpdateAccountHolderAddShareholders200Example = {
  summary: 'Shareholders added',
  value: {
    invalidFields: [],
    pspReference: 'ALPHANUMERIC_UNIQUE_RESPONSE_REFERENCE',
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      bankAccountDetails: [],
      businessDetails: {
        shareholders: [
          {
            address: {
              city: 'San Francisco',
              country: 'US',
              houseNumberOrName: '274',
              postalCode: '94107',
              stateOrProvince: 'CA',
              street: 'Brannan',
            },
            email: 'testshareholder2@email.com',
            name: { firstName: 'Shelly', lastName: 'Eller' },
            personalData: {
              dateOfBirth: '1970-01-01',
              documentData: [{ number: '1234567890', type: 'ID' }],
            },
            shareholderCode: 'SHAREHOLDER_CODE',
            shareholderType: 'Controller',
          },
        ],
        taxId: '123456789',
      },
      email: 'test@email.com',
      payoutMethods: [],
      webAddress: 'http://www.accountholderwebsite.com',
    },
  },
} as const

export const PostUpdateAccountHolderBankAccountDetailsExample = {
  summary: 'Update bank account details',
  value: {
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      email: 'tim@green.com',
      individualDetails: { name: { firstName: 'Tim', lastName: 'Green' } },
      bankAccountDetails: [
        {
          accountNumber: '1678116852',
          branchCode: '053101273',
          countryCode: 'US',
          currencyCode: 'USD',
          ownerName: 'Tim Green',
          ownerHouseNumberOrName: '100',
          ownerStreet: 'Main Street',
          ownerPostalCode: '02894',
          ownerCity: 'Springfield',
          ownerState: 'AZ',
          ownerCountryCode: 'US',
        },
      ],
    },
  },
} as const

export const PostUpdateAccountHolderBankAccountDetails200Example = {
  summary: 'Bank account details updated',
  value: {
    invalidFields: [],
    pspReference: 'ALPHANUMERIC_UNIQUE_RESPONSE_REFERENCE',
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      address: { country: 'US' },
      bankAccountDetails: [
        {
          accountNumber: '######6852',
          bankAccountUUID: 'BANK_ACCOUNT_UUID',
          branchCode: '053101273',
          countryCode: 'US',
          currencyCode: 'USD',
          ownerCity: 'Springfield',
          ownerCountryCode: 'US',
          ownerHouseNumberOrName: '100',
          ownerName: 'Tim Green',
          ownerPostalCode: '02894',
          ownerState: 'AZ',
          ownerStreet: 'Main Street',
          primaryAccount: false,
        },
      ],
      businessDetails: {
        doingBusinessAs: 'Real Good Restaurant',
        legalBusinessName: 'Real Good Restaurant Inc.',
        shareholders: [
          {
            address: { country: 'NL' },
            email: 'testshareholder@email.com',
            name: { firstName: 'John', lastName: 'Carpenter' },
            shareholderCode: 'SHAREHOLDER_CODE',
            shareholderType: 'Controller',
          },
        ],
      },
      email: 'tim@green.com',
      merchantCategoryCode: 'MCC_DEFAULT_VALUE',
      payoutMethods: [],
      webAddress: 'https://www.your-website.com',
    },
    accountHolderStatus: {
      status: 'Active',
      processingState: {
        disabled: false,
        processedFrom: { currency: 'USD', value: 0 },
        processedTo: { currency: 'USD', value: 0 },
        tierNumber: 0,
      },
      payoutState: {
        allowPayout: true,
        payoutLimit: { currency: 'USD', value: 0 },
        disabled: false,
        tierNumber: 0,
      },
    },
    legalEntity: 'Business',
    verification: {},
  },
} as const

export const PostUpdateAccountHolderBusinessDetailsExample = {
  summary: 'Update business details',
  value: {
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      businessDetails: {
        shareholders: [
          {
            shareholderType: 'Owner',
            address: {
              city: 'Amsterdam',
              country: 'NL',
              houseNumberOrName: '1',
              postalCode: '1111AA',
              stateOrProvince: 'NH',
              street: 'Main Street',
            },
            email: 'testshareholder2@email.com',
            name: { firstName: 'Shelly', lastName: 'Eller' },
          },
        ],
        taxId: 'BV123456789',
      },
      email: 'test@email.com',
      fullPhoneNumber: '+31612345678',
      webAddress: 'http://www.accountholderwebsite.com',
    },
  },
} as const

export const PostUpdateAccountHolderBusinessDetails200Example = {
  summary: 'Business details updated',
  value: {
    invalidFields: [],
    pspReference: 'ALPHANUMERIC_UNIQUE_RESPONSE_REFERENCE',
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      bankAccountDetails: [],
      businessDetails: {
        shareholders: [
          {
            address: {
              city: 'Amsterdam',
              country: 'NL',
              houseNumberOrName: '1',
              postalCode: '1111AA',
              stateOrProvince: 'NH',
              street: 'Main Street',
            },
            email: 'testshareholder2@email.com',
            name: { firstName: 'Shelly', lastName: 'Eller' },
            shareholderCode: 'SHAREHOLDER_CODE',
            shareholderType: 'Owner',
          },
        ],
        taxId: 'BV123456789',
      },
      email: 'test@email.com',
      payoutMethods: [],
      webAddress: 'http://www.accountholderwebsite.com',
    },
  },
} as const

export const PostUpdateAccountHolderGeneralExample = {
  summary: 'Update individual with documentData property',
  value: {
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      address: {
        city: 'NY',
        country: 'US',
        postalCode: '12345',
        stateOrProvince: 'NH',
        street: 'Main Street',
        houseNumberOrName: '100',
      },
      email: 'test@adyen.com',
      merchantCategoryCode: '7999',
      fullPhoneNumber: '+31612345678',
      webAddress: 'http://www.accountholderwebsite.com',
    },
  },
} as const

export const PostUpdateAccountHolderGeneral200Example = {
  summary: 'Individual updated with documentData property',
  value: {
    invalidFields: [],
    pspReference: 'ALPHANUMERIC_UNIQUE_RESPONSE_REFERENCE',
    accountHolderCode: 'YOUR_UNIQUE_ACCOUNT_HOLDER_CODE',
    accountHolderDetails: {
      address: {
        city: 'NY',
        country: 'US',
        houseNumberOrName: '100',
        postalCode: '12345',
        stateOrProvince: 'NH',
        street: 'Main Street',
      },
      bankAccountDetails: [],
      businessDetails: {
        doingBusinessAs: 'Real Good Restaurant',
        legalBusinessName: 'Real Good Restaurant Inc.',
        shareholders: [
          {
            address: { country: 'NL' },
            email: 'testshareholder@email.com',
            name: { firstName: 'John', lastName: 'Carpenter' },
            shareholderCode: 'SHAREHOLDER_CODE',
            shareholderType: 'Controller',
          },
        ],
      },
      email: 'test@adyen.com',
      merchantCategoryCode: 'UPDATE_MCC',
      payoutMethods: [],
      phoneNumber: { phoneCountryCode: 'NL', phoneNumber: '612345678', phoneType: 'Landline' },
      webAddress: 'http://www.accountholderwebsite.com',
    },
    accountHolderStatus: {
      status: 'Active',
      processingState: {
        disabled: false,
        processedFrom: { currency: 'USD', value: 0 },
        processedTo: { currency: 'USD', value: 0 },
        tierNumber: 0,
      },
      payoutState: {
        allowPayout: true,
        payoutLimit: { currency: 'USD', value: 0 },
        disabled: false,
        tierNumber: 0,
      },
    },
    legalEntity: 'Business',
    verification: {},
  },
} as const

export const PostUpdateAccountHolderStateBasicExample = {
  summary: 'Update account holder state',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    disable: true,
    reason: 'test reason payout',
    stateType: 'Payout',
  },
} as const

export const PostUploadDocumentBasicExample = {
  summary: 'Upload a document',
  value: {
    documentContent: 'dGVzdCBkb2N1bWVudCBjb250ZW50',
    documentDetail: {
      accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
      documentType: 'PASSPORT',
      filename: 'passport.png',
      description: 'test passport description',
    },
  },
} as const
