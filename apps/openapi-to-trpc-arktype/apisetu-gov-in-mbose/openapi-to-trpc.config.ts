import { defineConfig } from 'openapi-to-trpc'

// Meghalaya Board of School Education, Tura, Meghalaya 3.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apisetu.gov.in/mbose/3.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/mbose/3.0.0/openapi.yaml', schema: 'arktype' })
