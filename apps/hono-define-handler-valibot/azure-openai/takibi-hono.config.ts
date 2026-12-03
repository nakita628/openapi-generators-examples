import { defineConfig } from 'takibi-hono/config'

// Azure OpenAI Service API 2023-03-15-preview, official OpenAPI spec:
// https://github.com/microsoft/AzureOpenAI-with-APIM/blob/1c4d671ad8e17f51a8c88e15c1748c79bf0638f3/api_definitions/AzureOpenAI_OpenAPI.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/microsoft/AzureOpenAI-with-APIM/main/api_definitions/AzureOpenAI_OpenAPI.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
