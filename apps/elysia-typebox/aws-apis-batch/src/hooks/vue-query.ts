import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1CanceljobMutationKey() {
  return ['v1', '/v1/canceljob', 'POST'] as const
}

export function getPostV1CanceljobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.canceljob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.canceljob.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.canceljob.post>[0]
      options?: Parameters<typeof client.v1.canceljob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CanceljobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.canceljob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Canceljob<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.canceljob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.canceljob.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.canceljob.post>[0]
            options?: Parameters<typeof client.v1.canceljob.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CanceljobMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CreatecomputeenvironmentMutationKey() {
  return ['v1', '/v1/createcomputeenvironment', 'POST'] as const
}

export function getPostV1CreatecomputeenvironmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.createcomputeenvironment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.createcomputeenvironment.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.createcomputeenvironment.post>[0]
      options?: Parameters<typeof client.v1.createcomputeenvironment.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CreatecomputeenvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.createcomputeenvironment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Createcomputeenvironment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.createcomputeenvironment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.createcomputeenvironment.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.createcomputeenvironment.post>[0]
            options?: Parameters<typeof client.v1.createcomputeenvironment.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CreatecomputeenvironmentMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CreatejobqueueMutationKey() {
  return ['v1', '/v1/createjobqueue', 'POST'] as const
}

export function getPostV1CreatejobqueueMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.createjobqueue.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.createjobqueue.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.createjobqueue.post>[0]
      options?: Parameters<typeof client.v1.createjobqueue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CreatejobqueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.createjobqueue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Createjobqueue<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.createjobqueue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.createjobqueue.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.createjobqueue.post>[0]
            options?: Parameters<typeof client.v1.createjobqueue.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CreatejobqueueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CreateschedulingpolicyMutationKey() {
  return ['v1', '/v1/createschedulingpolicy', 'POST'] as const
}

export function getPostV1CreateschedulingpolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.createschedulingpolicy.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.createschedulingpolicy.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.createschedulingpolicy.post>[0]
      options?: Parameters<typeof client.v1.createschedulingpolicy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CreateschedulingpolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.createschedulingpolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Createschedulingpolicy<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.createschedulingpolicy.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.createschedulingpolicy.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.createschedulingpolicy.post>[0]
            options?: Parameters<typeof client.v1.createschedulingpolicy.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CreateschedulingpolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DeletecomputeenvironmentMutationKey() {
  return ['v1', '/v1/deletecomputeenvironment', 'POST'] as const
}

export function getPostV1DeletecomputeenvironmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.deletecomputeenvironment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.deletecomputeenvironment.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.deletecomputeenvironment.post>[0]
      options?: Parameters<typeof client.v1.deletecomputeenvironment.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DeletecomputeenvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.deletecomputeenvironment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Deletecomputeenvironment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.deletecomputeenvironment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.deletecomputeenvironment.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.deletecomputeenvironment.post>[0]
            options?: Parameters<typeof client.v1.deletecomputeenvironment.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DeletecomputeenvironmentMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DeletejobqueueMutationKey() {
  return ['v1', '/v1/deletejobqueue', 'POST'] as const
}

export function getPostV1DeletejobqueueMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.deletejobqueue.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.deletejobqueue.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.deletejobqueue.post>[0]
      options?: Parameters<typeof client.v1.deletejobqueue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DeletejobqueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.deletejobqueue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Deletejobqueue<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.deletejobqueue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.deletejobqueue.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.deletejobqueue.post>[0]
            options?: Parameters<typeof client.v1.deletejobqueue.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DeletejobqueueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DeleteschedulingpolicyMutationKey() {
  return ['v1', '/v1/deleteschedulingpolicy', 'POST'] as const
}

export function getPostV1DeleteschedulingpolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.deleteschedulingpolicy.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.deleteschedulingpolicy.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.deleteschedulingpolicy.post>[0]
      options?: Parameters<typeof client.v1.deleteschedulingpolicy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DeleteschedulingpolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.deleteschedulingpolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Deleteschedulingpolicy<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.deleteschedulingpolicy.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.deleteschedulingpolicy.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.deleteschedulingpolicy.post>[0]
            options?: Parameters<typeof client.v1.deleteschedulingpolicy.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DeleteschedulingpolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DeregisterjobdefinitionMutationKey() {
  return ['v1', '/v1/deregisterjobdefinition', 'POST'] as const
}

export function getPostV1DeregisterjobdefinitionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.deregisterjobdefinition.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.deregisterjobdefinition.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.deregisterjobdefinition.post>[0]
      options?: Parameters<typeof client.v1.deregisterjobdefinition.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DeregisterjobdefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.deregisterjobdefinition.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Deregisterjobdefinition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.deregisterjobdefinition.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.deregisterjobdefinition.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.deregisterjobdefinition.post>[0]
            options?: Parameters<typeof client.v1.deregisterjobdefinition.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DeregisterjobdefinitionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DescribecomputeenvironmentsMutationKey() {
  return ['v1', '/v1/describecomputeenvironments', 'POST'] as const
}

export function getPostV1DescribecomputeenvironmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.describecomputeenvironments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.describecomputeenvironments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.describecomputeenvironments.post>[0]
      options?: Parameters<typeof client.v1.describecomputeenvironments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DescribecomputeenvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.describecomputeenvironments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Describecomputeenvironments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.describecomputeenvironments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.describecomputeenvironments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.describecomputeenvironments.post>[0]
            options?: Parameters<typeof client.v1.describecomputeenvironments.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DescribecomputeenvironmentsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DescribejobdefinitionsMutationKey() {
  return ['v1', '/v1/describejobdefinitions', 'POST'] as const
}

export function getPostV1DescribejobdefinitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.describejobdefinitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.describejobdefinitions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.describejobdefinitions.post>[0]
      options?: Parameters<typeof client.v1.describejobdefinitions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DescribejobdefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.describejobdefinitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Describejobdefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.describejobdefinitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.describejobdefinitions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.describejobdefinitions.post>[0]
            options?: Parameters<typeof client.v1.describejobdefinitions.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DescribejobdefinitionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DescribejobqueuesMutationKey() {
  return ['v1', '/v1/describejobqueues', 'POST'] as const
}

export function getPostV1DescribejobqueuesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.describejobqueues.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.describejobqueues.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.describejobqueues.post>[0]
      options?: Parameters<typeof client.v1.describejobqueues.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DescribejobqueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.describejobqueues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Describejobqueues<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.describejobqueues.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.describejobqueues.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.describejobqueues.post>[0]
            options?: Parameters<typeof client.v1.describejobqueues.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DescribejobqueuesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DescribejobsMutationKey() {
  return ['v1', '/v1/describejobs', 'POST'] as const
}

export function getPostV1DescribejobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.describejobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.describejobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.describejobs.post>[0]
      options?: Parameters<typeof client.v1.describejobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DescribejobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.describejobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Describejobs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.describejobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.describejobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.describejobs.post>[0]
            options?: Parameters<typeof client.v1.describejobs.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DescribejobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DescribeschedulingpoliciesMutationKey() {
  return ['v1', '/v1/describeschedulingpolicies', 'POST'] as const
}

export function getPostV1DescribeschedulingpoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.describeschedulingpolicies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.describeschedulingpolicies.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.describeschedulingpolicies.post>[0]
      options?: Parameters<typeof client.v1.describeschedulingpolicies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DescribeschedulingpoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.describeschedulingpolicies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Describeschedulingpolicies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.describeschedulingpolicies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.describeschedulingpolicies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.describeschedulingpolicies.post>[0]
            options?: Parameters<typeof client.v1.describeschedulingpolicies.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DescribeschedulingpoliciesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ListjobsMutationKey() {
  return ['v1', '/v1/listjobs', 'POST'] as const
}

export function getPostV1ListjobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.listjobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.listjobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.listjobs.post>[0]
      options?: Parameters<typeof client.v1.listjobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ListjobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.listjobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Listjobs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.listjobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.listjobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.listjobs.post>[0]
            options?: Parameters<typeof client.v1.listjobs.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ListjobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ListschedulingpoliciesMutationKey() {
  return ['v1', '/v1/listschedulingpolicies', 'POST'] as const
}

export function getPostV1ListschedulingpoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.listschedulingpolicies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.listschedulingpolicies.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.listschedulingpolicies.post>[0]
      options?: Parameters<typeof client.v1.listschedulingpolicies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ListschedulingpoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.listschedulingpolicies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Listschedulingpolicies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.listschedulingpolicies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.listschedulingpolicies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.listschedulingpolicies.post>[0]
            options?: Parameters<typeof client.v1.listschedulingpolicies.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ListschedulingpoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>,
) {
  return ['v1', '/v1/tags/{resourceArn}', toValue(params)] as const
}

export function getV1TagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TagsResourceArnMutationKey() {
  return ['v1', '/v1/tags/{resourceArn}', 'POST'] as const
}

export function getPostV1TagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RegisterjobdefinitionMutationKey() {
  return ['v1', '/v1/registerjobdefinition', 'POST'] as const
}

export function getPostV1RegisterjobdefinitionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.registerjobdefinition.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.registerjobdefinition.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.registerjobdefinition.post>[0]
      options?: Parameters<typeof client.v1.registerjobdefinition.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegisterjobdefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registerjobdefinition.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Registerjobdefinition<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.registerjobdefinition.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.registerjobdefinition.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.registerjobdefinition.post>[0]
            options?: Parameters<typeof client.v1.registerjobdefinition.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RegisterjobdefinitionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SubmitjobMutationKey() {
  return ['v1', '/v1/submitjob', 'POST'] as const
}

export function getPostV1SubmitjobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.submitjob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.submitjob.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.submitjob.post>[0]
      options?: Parameters<typeof client.v1.submitjob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SubmitjobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.submitjob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Submitjob<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.submitjob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.submitjob.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.submitjob.post>[0]
            options?: Parameters<typeof client.v1.submitjob.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SubmitjobMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1TerminatejobMutationKey() {
  return ['v1', '/v1/terminatejob', 'POST'] as const
}

export function getPostV1TerminatejobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.terminatejob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.terminatejob.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.terminatejob.post>[0]
      options?: Parameters<typeof client.v1.terminatejob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TerminatejobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.terminatejob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Terminatejob<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.terminatejob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.terminatejob.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.terminatejob.post>[0]
            options?: Parameters<typeof client.v1.terminatejob.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TerminatejobMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1UpdatecomputeenvironmentMutationKey() {
  return ['v1', '/v1/updatecomputeenvironment', 'POST'] as const
}

export function getPostV1UpdatecomputeenvironmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.updatecomputeenvironment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.updatecomputeenvironment.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.updatecomputeenvironment.post>[0]
      options?: Parameters<typeof client.v1.updatecomputeenvironment.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UpdatecomputeenvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.updatecomputeenvironment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Updatecomputeenvironment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.updatecomputeenvironment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.updatecomputeenvironment.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.updatecomputeenvironment.post>[0]
            options?: Parameters<typeof client.v1.updatecomputeenvironment.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1UpdatecomputeenvironmentMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1UpdatejobqueueMutationKey() {
  return ['v1', '/v1/updatejobqueue', 'POST'] as const
}

export function getPostV1UpdatejobqueueMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.updatejobqueue.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.updatejobqueue.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.updatejobqueue.post>[0]
      options?: Parameters<typeof client.v1.updatejobqueue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UpdatejobqueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.updatejobqueue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Updatejobqueue<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.updatejobqueue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.updatejobqueue.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.updatejobqueue.post>[0]
            options?: Parameters<typeof client.v1.updatejobqueue.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1UpdatejobqueueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1UpdateschedulingpolicyMutationKey() {
  return ['v1', '/v1/updateschedulingpolicy', 'POST'] as const
}

export function getPostV1UpdateschedulingpolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.updateschedulingpolicy.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.updateschedulingpolicy.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.updateschedulingpolicy.post>[0]
      options?: Parameters<typeof client.v1.updateschedulingpolicy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UpdateschedulingpolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.updateschedulingpolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Updateschedulingpolicy<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.updateschedulingpolicy.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.updateschedulingpolicy.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.updateschedulingpolicy.post>[0]
            options?: Parameters<typeof client.v1.updateschedulingpolicy.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1UpdateschedulingpolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
