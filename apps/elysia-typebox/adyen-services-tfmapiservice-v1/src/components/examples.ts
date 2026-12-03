export const Generic400Example = {
  summary: 'Response code 400. Bad request.',
  value: {
    status: 400,
    errorCode: '702',
    message: 'Problem reading or understanding the request.',
    errorType: 'validation',
  },
} as const

export const Generic403Example = {
  summary: 'Response code 403. Forbidden.',
  value: {
    status: 403,
    errorCode: '010',
    message: 'Insufficient permissions to process the request.',
    errorType: 'security',
  },
} as const

export const Generic422Example = {
  summary: 'Response code 422. Unprocessable entity.',
  value: {
    status: 422,
    errorCode: '901',
    message: 'Request validation error.',
    errorType: 'validation',
  },
} as const

export const Generic500Example = {
  summary: 'Response code 500. Internal server error.',
  value: {
    status: 500,
    errorCode: '000',
    message: 'The server could not process the request.',
    errorType: 'internal',
  },
} as const

export const PostAssignTerminalsAssignTerminalCompanyExample = {
  summary: 'Assign a terminal to the company inventory',
  description: 'Assign one or more terminals to the inventory of the company account.',
  value: { companyAccount: 'YOUR_COMPANY_ACCOUNT', terminals: ['P400Plus-275479597'] },
} as const

export const PostAssignTerminalsAssignTerminalCompany200Example = {
  summary: "Example response for request 'assignTerminalCompany'",
  value: { results: { 'P400Plus-275479597': 'RemoveConfigScheduled' } },
} as const

export const PostAssignTerminalsAssignTerminalMerchantExample = {
  summary: 'Assign a terminal to the inventory of a merchant account',
  description: 'Assign one or more terminals to the inventory of the merchant account.',
  value: {
    companyAccount: 'YOUR_COMPANY_ACCOUNT',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    merchantInventory: true,
    terminals: ['P400Plus-275479597'],
  },
} as const

export const PostAssignTerminalsAssignTerminalMerchant200Example = {
  summary: "Example response for request 'assignTerminalMerchant'",
  value: { results: { 'P400Plus-275479597': 'RemoveConfigScheduled' } },
} as const

export const PostAssignTerminalsAssignTerminalStoreExample = {
  summary: 'Assign a terminal to a store',
  description: 'Assign one or more terminals to the specified store.',
  value: {
    companyAccount: 'YOUR_COMPANY_ACCOUNT',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    store: 'YOUR_STORE',
    terminals: ['P400Plus-275479597'],
  },
} as const

export const PostAssignTerminalsAssignTerminalStore200Example = {
  summary: "Example response for request 'assignTerminalStore'",
  value: { results: { 'P400Plus-275479597': 'RemoveConfigScheduled' } },
} as const

export const PostFindTerminalFindTerminalExample = {
  summary: 'Find where a terminal is assigned to',
  description:
    'Returns the company account, merchant account, or store that the payment terminal is assigned to.',
  value: { terminal: 'M400-401972715' },
} as const

export const PostFindTerminalFindTerminal200Example = {
  summary: "Example response for request 'findTerminal'",
  value: {
    companyAccount: 'YOUR_COMPANY_ACCOUNT',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    merchantInventory: false,
    store: 'YOUR_STORE',
    terminal: 'M400-401972715',
  },
} as const

export const PostGetStoresUnderAccountGetStoresCompanyExample = {
  summary: 'Get all the stores under a company',
  description: 'Returns a list of all stores associated with the specified company account.',
  value: { companyAccount: 'YOUR_COMPANY_ACCOUNT' },
} as const

export const PostGetStoresUnderAccountGetStoresCompany200Example = {
  summary: "Example response for request 'getStoresCompany'",
  value: {
    stores: [
      {
        store: 'YOUR_STORE',
        description: 'YOUR_STORE',
        address: {
          city: 'The City',
          countryCode: 'NL',
          postalCode: '1234',
          streetAddress: 'The Street',
        },
        status: 'Active',
        merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
      },
    ],
  },
} as const

export const PostGetStoresUnderAccountGetStoresMerchantExample = {
  summary: 'Get all the stores under a merchant account',
  description: 'Returns a list of all stores associated with the specified merchant account.',
  value: { companyAccount: 'YOUR_COMPANY_ACCOUNT', merchantAccount: 'YOUR_MERCHANT_ACCOUNT' },
} as const

export const PostGetStoresUnderAccountGetStoresMerchant200Example = {
  summary: "Example response for request 'getStoresMerchant'",
  value: {
    stores: [
      {
        store: 'YOUR_STORE',
        description: 'YOUR_STORE',
        address: {
          city: 'The City',
          countryCode: 'NL',
          postalCode: '1234',
          streetAddress: 'The Street',
        },
        status: 'Active',
        merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
      },
    ],
  },
} as const

export const PostGetTerminalDetailsGetTerminalDetailsExample = {
  summary: 'Get information about a specific terminal',
  description:
    'Returns the details of a payment terminal, including where the terminal is assigned to.',
  value: { terminal: 'M400-401972715' },
} as const

export const PostGetTerminalDetailsGetTerminalDetails200Example = {
  summary: "Example response for request 'getTerminalDetails'",
  value: {
    companyAccount: 'YOUR_COMPANY_ACCOUNT',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    merchantInventory: false,
    store: 'YOUR_STORE',
    terminal: 'M400-401972715',
    deviceModel: 'M400',
    serialNumber: '401-972-715',
    permanentTerminalId: '88912016',
    terminalStatus: 'SwitchedOff',
    firmwareVersion: 'Verifone_VOS 1.57.6',
    country: 'NETHERLANDS',
    storeDetails: {
      store: 'YOUR_STORE',
      description: 'TestStore',
      address: {
        city: 'The City',
        countryCode: 'NL',
        postalCode: '1234',
        streetAddress: 'The Street',
      },
    },
    ethernetMac: '60:c7:98:5a:69:cd',
    ethernetIp: '192.168.2.11',
    wifiMac: 'c4:ac:59:47:f3:71',
    wifiIp: '192.168.2.12',
    dhcpEnabled: false,
  },
} as const

export const PostGetTerminalsUnderAccountGetTerminalsCompanyExample = {
  summary: 'Get all the terminals under a company account',
  description:
    'Returns a list of terminals associated with the company, indicating where each terminal is assigned to.',
  value: { companyAccount: 'YOUR_COMPANY_ACCOUNT' },
} as const

export const PostGetTerminalsUnderAccountGetTerminalsCompany200Example = {
  summary: "Example response for request 'getTerminalsCompany'",
  value: {
    companyAccount: 'YOUR_COMPANY_ACCOUNT',
    merchantAccounts: [
      {
        merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
        inStoreTerminals: ['P400Plus-275479597'],
        stores: [{ store: 'YOUR_STORE', inStoreTerminals: ['M400-401972715'] }],
      },
    ],
  },
} as const

export const PostGetTerminalsUnderAccountGetTerminalsMerchantExample = {
  summary: 'Get all the terminals under a merchant account',
  description:
    'Returns a list of terminals associated with the merchant account, indicating where each terminal is assigned to.',
  value: { companyAccount: 'YOUR_COMPANY_ACCOUNT', merchantAccount: 'YOUR_MERCHANT_ACCOUNT' },
} as const

export const PostGetTerminalsUnderAccountGetTerminalsMerchant200Example = {
  summary: "Example response for request 'getTerminalsMerchant'",
  value: {
    companyAccount: 'YOUR_COMPANY_ACCOUNT',
    merchantAccounts: [
      {
        merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
        inStoreTerminals: ['P400Plus-275479597'],
        stores: [{ store: 'YOUR_STORE', inStoreTerminals: ['M400-401972715'] }],
      },
    ],
  },
} as const

export const PostGetTerminalsUnderAccountGetTerminalsStoreExample = {
  summary: 'Get all the terminals assigned to a store',
  description: 'Returns a list of terminals assigned to the specified store.',
  value: {
    companyAccount: 'YOUR_COMPANY_ACCOUNT',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    store: 'YOUR_STORE',
  },
} as const

export const PostGetTerminalsUnderAccountGetTerminalsStore200Example = {
  summary: "Example response for request 'getTerminalsStore'",
  value: {
    companyAccount: 'YOUR_COMPANY_ACCOUNT',
    merchantAccounts: [
      {
        merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
        stores: [{ store: 'YOUR_STORE', inStoreTerminals: ['M400-401972715'] }],
      },
    ],
  },
} as const
