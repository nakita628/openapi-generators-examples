export const ApiKeySecurityScheme = {
  description:
    'Find your API key in [your dashboard](https://dashboard.pdfblocks.com/users/sign_in), or [get a free API key](https://www.pdfblocks.com/try-free).',
  in: 'header',
  name: 'X-Api-Key',
  type: 'apiKey',
} as const
