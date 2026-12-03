import { t } from 'elysia'
import {
  BodySchema,
  Schema2Schema,
  VhostSchema,
  WannabeAddonProviderSchema,
  WannabeAddonSchema,
  WannabeApplicationSchema,
  WannabeConsumerSchema,
  WannabeEnvSchema,
  WannabeOrganisationSchema,
  WannabePlanSchema,
  WannabeUserSchema,
} from './schemas'

export const BodyRequestBodySchema = BodySchema

export const VhostRequestBodySchema = VhostSchema

export const WannabeAddonRequestBodySchema = WannabeAddonSchema

export const WannabeAddonProviderRequestBodySchema = WannabeAddonProviderSchema

export const WannabeApplicationRequestBodySchema = WannabeApplicationSchema

export const WannabeConsumerRequestBodySchema = WannabeConsumerSchema

export const WannabeEnvRequestBodySchema = WannabeEnvSchema

export const WannabeMemberRequestBodySchema = Schema2Schema

export const WannabeOrganisationRequestBodySchema = WannabeOrganisationSchema

export const WannabePlanRequestBodySchema = WannabePlanSchema

export const WannabeUserRequestBodySchema = WannabeUserSchema

export const DeleteMatomoRequestBodySchema = t.Unknown()

export const ListNetworkGroupsRequestBodySchema = t.Unknown()
