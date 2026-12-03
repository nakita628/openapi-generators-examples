import { t } from 'elysia'
import {
  EndpointsEndpointDeleteBatchPayloadSchema,
  KubernetesK8sConfigMapWriteRequestSchema,
  KubernetesK8sDeploymentWriteRequestSchema,
  KubernetesK8sIngressControllerSchema,
  KubernetesK8sIngressInfoSchema,
  KubernetesK8sNamespaceDetailsSchema,
  KubernetesK8sSecretWriteRequestSchema,
  KubernetesK8sServiceInfoSchema,
} from './schemas'

export const KubernetesK8sDeploymentWriteRequestRequestBodySchema =
  KubernetesK8sDeploymentWriteRequestSchema

export const KubernetesK8sIngressControllerArrayRequestBodySchema = t.Array(
  KubernetesK8sIngressControllerSchema,
)

export const EndpointsEndpointDeleteBatchPayloadRequestBodySchema =
  EndpointsEndpointDeleteBatchPayloadSchema

export const KubernetesK8sNamespaceDetailsRequestBodySchema = KubernetesK8sNamespaceDetailsSchema

export const KubernetesK8sConfigMapWriteRequestRequestBodySchema =
  KubernetesK8sConfigMapWriteRequestSchema

export const KubernetesK8sIngressInfoRequestBodySchema = KubernetesK8sIngressInfoSchema

export const KubernetesK8sSecretWriteRequestRequestBodySchema =
  KubernetesK8sSecretWriteRequestSchema

export const KubernetesK8sServiceInfoRequestBodySchema = KubernetesK8sServiceInfoSchema
