export const BasicAuthSecurityScheme = {
  type: 'http',
  scheme: 'basic',
  description:
    "Basic authentication, with the user's email as the username, and the API\nkey as the password. The API key can be fetched using the\n`/fetch_api_key` or `/dev_fetch_api_key` endpoints.\n",
} as const
