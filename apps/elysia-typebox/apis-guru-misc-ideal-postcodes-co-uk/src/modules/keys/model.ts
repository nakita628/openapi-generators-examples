import { t, type UnwrapSchema } from 'elysia'

export const KeysModel = {
  KeyAvailabilityParams: t.Object({
    key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
  }),
  ListConfigsParams: t.Object({
    key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
  }),
  ListConfigsQuery: t.Object({
    user_token: t.Optional(
      t.String({
        example: 'uk_B59ScW1p1HHouf1VqclEPZUx',
        title: 'User Token',
        description:
          'A secret key used for sensitive operations on your account and API Keys.\n\nYour user token can be retrieved and managed from your [accounts page](https://ideal-postcodes.co.uk/account).\n\nTypically beings `uk_...`\n',
      }),
    ),
  }),
  CreateConfigParams: t.Object({
    key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
  }),
  CreateConfigQuery: t.Object({
    user_token: t.Optional(
      t.String({
        example: 'uk_B59ScW1p1HHouf1VqclEPZUx',
        title: 'User Token',
        description:
          'A secret key used for sensitive operations on your account and API Keys.\n\nYour user token can be retrieved and managed from your [accounts page](https://ideal-postcodes.co.uk/account).\n\nTypically beings `uk_...`\n',
      }),
    ),
  }),
  RetrieveConfigParams: t.Object({
    key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
    config: t.String({
      example: 'idpc-be',
      title: 'Configuration Name',
      description: 'User provided configuration object name',
    }),
  }),
  UpdateConfigParams: t.Object({
    key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
    config: t.String({
      example: 'idpc-be',
      title: 'Configuration Name',
      description: 'User provided configuration object name',
    }),
  }),
  UpdateConfigQuery: t.Object({
    user_token: t.Optional(
      t.String({
        example: 'uk_B59ScW1p1HHouf1VqclEPZUx',
        title: 'User Token',
        description:
          'A secret key used for sensitive operations on your account and API Keys.\n\nYour user token can be retrieved and managed from your [accounts page](https://ideal-postcodes.co.uk/account).\n\nTypically beings `uk_...`\n',
      }),
    ),
  }),
  DeleteConfigParams: t.Object({
    key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
    config: t.String({
      example: 'idpc-be',
      title: 'Configuration Name',
      description: 'User provided configuration object name',
    }),
  }),
  DeleteConfigQuery: t.Object({
    user_token: t.Optional(
      t.String({
        example: 'uk_B59ScW1p1HHouf1VqclEPZUx',
        title: 'User Token',
        description:
          'A secret key used for sensitive operations on your account and API Keys.\n\nYour user token can be retrieved and managed from your [accounts page](https://ideal-postcodes.co.uk/account).\n\nTypically beings `uk_...`\n',
      }),
    ),
  }),
  DeleteConfigResponse200: t.Object(
    {
      code: t.Literal(2000),
      message: t.Literal('Success'),
      result: t.Object({ deleted: t.Number({ format: 'int32', minimum: 0, example: 1 }) }),
    },
    { title: 'Config Delete Response' },
  ),
  KeyDetailsParams: t.Object({
    key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
  }),
  KeyDetailsQuery: t.Object({
    user_token: t.Optional(
      t.String({
        example: 'uk_B59ScW1p1HHouf1VqclEPZUx',
        title: 'User Token',
        description:
          'A secret key used for sensitive operations on your account and API Keys.\n\nYour user token can be retrieved and managed from your [accounts page](https://ideal-postcodes.co.uk/account).\n\nTypically beings `uk_...`\n',
      }),
    ),
  }),
  ListLicenseesParams: t.Object({
    key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
  }),
  ListLicenseesQuery: t.Object({
    starting_after: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    user_token: t.Optional(
      t.String({
        example: 'uk_B59ScW1p1HHouf1VqclEPZUx',
        title: 'User Token',
        description:
          'A secret key used for sensitive operations on your account and API Keys.\n\nYour user token can be retrieved and managed from your [accounts page](https://ideal-postcodes.co.uk/account).\n\nTypically beings `uk_...`\n',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 100,
        example: 5,
        title: 'Limit',
        description:
          'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
        default: 10,
      }),
    ),
    query: t.Optional(t.String()),
  }),
  CreateLicenseeParams: t.Object({
    key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
  }),
  CreateLicenseeQuery: t.Object({
    user_token: t.Optional(
      t.String({
        example: 'uk_B59ScW1p1HHouf1VqclEPZUx',
        title: 'User Token',
        description:
          'A secret key used for sensitive operations on your account and API Keys.\n\nYour user token can be retrieved and managed from your [accounts page](https://ideal-postcodes.co.uk/account).\n\nTypically beings `uk_...`\n',
      }),
    ),
  }),
  RetrieveLicenseeParams: t.Object({
    key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
    licensee: t.String({
      example: 'sk_hk71kco54zGSGvF9eXXrvvnMOLLNh',
      title: 'Licensee Key',
      description: 'Uniquely identifies a licensee\n',
    }),
  }),
  RetrieveLicenseeQuery: t.Object({
    user_token: t.Optional(
      t.String({
        example: 'uk_B59ScW1p1HHouf1VqclEPZUx',
        title: 'User Token',
        description:
          'A secret key used for sensitive operations on your account and API Keys.\n\nYour user token can be retrieved and managed from your [accounts page](https://ideal-postcodes.co.uk/account).\n\nTypically beings `uk_...`\n',
      }),
    ),
  }),
  UpdateLicenseeParams: t.Object({
    key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
    licensee: t.String({
      example: 'sk_hk71kco54zGSGvF9eXXrvvnMOLLNh',
      title: 'Licensee Key',
      description: 'Uniquely identifies a licensee\n',
    }),
  }),
  UpdateLicenseeQuery: t.Object({
    user_token: t.Optional(
      t.String({
        example: 'uk_B59ScW1p1HHouf1VqclEPZUx',
        title: 'User Token',
        description:
          'A secret key used for sensitive operations on your account and API Keys.\n\nYour user token can be retrieved and managed from your [accounts page](https://ideal-postcodes.co.uk/account).\n\nTypically beings `uk_...`\n',
      }),
    ),
  }),
  DeleteLicenseeParams: t.Object({
    key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
    licensee: t.String({
      example: 'sk_hk71kco54zGSGvF9eXXrvvnMOLLNh',
      title: 'Licensee Key',
      description: 'Uniquely identifies a licensee\n',
    }),
  }),
  DeleteLicenseeQuery: t.Object({
    user_token: t.Optional(
      t.String({
        example: 'uk_B59ScW1p1HHouf1VqclEPZUx',
        title: 'User Token',
        description:
          'A secret key used for sensitive operations on your account and API Keys.\n\nYour user token can be retrieved and managed from your [accounts page](https://ideal-postcodes.co.uk/account).\n\nTypically beings `uk_...`\n',
      }),
    ),
  }),
  DeleteLicenseeResponse200: t.Object(
    {
      code: t.Literal(2000),
      message: t.Literal('Success'),
      result: t.Object({ deleted: t.Number({ format: 'int32', minimum: 0, example: 1 }) }),
    },
    { title: 'Licensee Delete Response' },
  ),
  KeyLogsParams: t.Object({
    key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
  }),
  KeyLogsQuery: t.Object({
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1418556452651,
        title: 'Start Time',
        description:
          'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
      }),
    ),
    end: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1418556477882,
        title: 'End Time',
        description:
          'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
      }),
    ),
    licensee: t.Optional(
      t.String({
        example: 'sk_hk71kco54zGSGvF9eXXrvvnMOLLNh',
        title: 'Licensee Key',
        description: 'Uniquely identifies a licensee\n',
      }),
    ),
  }),
  KeyUsageParams: t.Object({
    key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
  }),
  KeyUsageQuery: t.Object({
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1418556452651,
        title: 'Start Time',
        description:
          'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
      }),
    ),
    end: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1418556477882,
        title: 'End Time',
        description:
          'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
      }),
    ),
    tags: t.Optional(
      t.String({
        example: 'foo,bar',
        title: 'Tags',
        description:
          'A comma separated list of tags to query over. \n\nUseful if you want to specify the circumstances in which the request was made.\n\nIf multiple tags are specified, the response will only comprise of requests for which all the tags are satisfied - i.e. searching `"foo,bar"` will only query requests which tagged both `"foo"` and `"bar"`.\n',
      }),
    ),
    licensee: t.Optional(
      t.String({
        example: 'sk_hk71kco54zGSGvF9eXXrvvnMOLLNh',
        title: 'Licensee Key',
        description: 'Uniquely identifies a licensee\n',
      }),
    ),
  }),
} as const

export type KeysModel = { [k in keyof typeof KeysModel]: UnwrapSchema<(typeof KeysModel)[k]> }
