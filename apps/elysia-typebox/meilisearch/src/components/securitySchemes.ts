export const BearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'Uuidv4, string or JWT',
  description:
    'An API key is a token that you provide when making API calls. Include the token in a header parameter called `Authorization`.\nExample: `Authorization: Bearer 8fece4405662dd830e4cb265e7e047aab2e79672a760a12712d2a263c9003509`',
} as const
