import { defineConfig } from 'takibi-hono/config'

// Amazon Connect Participant Service 2018-09-07, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/connectparticipant/2018-09-07/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/connectparticipant/2018-09-07/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
