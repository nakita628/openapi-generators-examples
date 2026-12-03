import { t } from 'elysia'

export const RidParamsSchema = t.String()

export const ApiKeyParamsSchema = t.String()

export const ThirdPartyRidParamsSchema = t.String()

export const PasswordlessRidParamsSchema = t.String()

export const EmailVerificationRidParamsSchema = t.String()

export const MultitenancyRidParamsSchema = t.String()

export const OauthRidParamsSchema = t.String()

export const UserMetadataRidParamsSchema = t.String()

export const UserRolesRidParamsSchema = t.String()

export const SessionRidParamsSchema = t.String()

export const JwtRIDParamsSchema = t.String()

export const UserIdMappingRidParamsSchema = t.String()

export const DashboardRidParamsSchema = t.String()

export const TotpRidParamsSchema = t.String()

export const AccountLinkingRidParamsSchema = t.String()

export const CdiVersionParamsSchema = t.String()

export const PaginationTokenParamsSchema = t.String()

export const LimitParamsSchema = t.Number()

export const TimeJoinedOrderParamsSchema = t.UnionEnum(['ASC', 'DESC'], { default: undefined })

export const EmailParamsSchema = t.String({ example: 'johndoe@gmail.com' })

export const UserIdParamsSchema = t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' })

export const UserIdRequiredParamsSchema = t.String({
  example: 'fa7a0841-b533-4478-9253-0fde890c576',
})

export const RoleRequiredParamsSchema = t.String({ example: 'admin' })

export const PermissionRequiredParamsSchema = t.String({ example: 'permission' })

export const IncludeRecipeIdsParamsSchema = t.String({ example: 'val1,val2,val3..' })
