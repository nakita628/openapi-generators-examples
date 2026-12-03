import { t } from 'elysia'

export const UserMigrationInflightJobsHeaderSchema = t.String({
  example: 'total=10; remaining=9; resets=60',
})
