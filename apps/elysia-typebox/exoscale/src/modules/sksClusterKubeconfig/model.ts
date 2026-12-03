import { t, type UnwrapSchema } from 'elysia'

export const SksClusterKubeconfigModel = {
  generateSksClusterKubeconfigParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  generateSksClusterKubeconfigResponse200: t.Object({ kubeconfig: t.Optional(t.String()) }),
} as const

export type SksClusterKubeconfigModel = {
  [k in keyof typeof SksClusterKubeconfigModel]: UnwrapSchema<(typeof SksClusterKubeconfigModel)[k]>
}
