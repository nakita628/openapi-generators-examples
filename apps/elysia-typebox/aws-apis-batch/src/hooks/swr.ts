import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1CanceljobKey() {
  return ['v1', '/v1/canceljob', 'POST'] as const
}

export function usePostV1Canceljob<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.canceljob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.canceljob.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.canceljob.post>[0]
      options?: Parameters<typeof client.v1.canceljob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CanceljobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.canceljob.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.canceljob.post>[0]
        options?: Parameters<typeof client.v1.canceljob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.canceljob.post>[0]
            options?: Parameters<typeof client.v1.canceljob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.canceljob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CreatecomputeenvironmentKey() {
  return ['v1', '/v1/createcomputeenvironment', 'POST'] as const
}

export function usePostV1Createcomputeenvironment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.createcomputeenvironment.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.createcomputeenvironment.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.createcomputeenvironment.post>[0]
      options?: Parameters<typeof client.v1.createcomputeenvironment.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CreatecomputeenvironmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.createcomputeenvironment.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.createcomputeenvironment.post>[0]
        options?: Parameters<typeof client.v1.createcomputeenvironment.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.createcomputeenvironment.post>[0]
            options?: Parameters<typeof client.v1.createcomputeenvironment.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.createcomputeenvironment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CreatejobqueueKey() {
  return ['v1', '/v1/createjobqueue', 'POST'] as const
}

export function usePostV1Createjobqueue<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.createjobqueue.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.createjobqueue.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.createjobqueue.post>[0]
      options?: Parameters<typeof client.v1.createjobqueue.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CreatejobqueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.createjobqueue.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.createjobqueue.post>[0]
        options?: Parameters<typeof client.v1.createjobqueue.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.createjobqueue.post>[0]
            options?: Parameters<typeof client.v1.createjobqueue.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.createjobqueue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CreateschedulingpolicyKey() {
  return ['v1', '/v1/createschedulingpolicy', 'POST'] as const
}

export function usePostV1Createschedulingpolicy<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.createschedulingpolicy.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.createschedulingpolicy.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.createschedulingpolicy.post>[0]
      options?: Parameters<typeof client.v1.createschedulingpolicy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CreateschedulingpolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.createschedulingpolicy.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.createschedulingpolicy.post>[0]
        options?: Parameters<typeof client.v1.createschedulingpolicy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.createschedulingpolicy.post>[0]
            options?: Parameters<typeof client.v1.createschedulingpolicy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.createschedulingpolicy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DeletecomputeenvironmentKey() {
  return ['v1', '/v1/deletecomputeenvironment', 'POST'] as const
}

export function usePostV1Deletecomputeenvironment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.deletecomputeenvironment.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.deletecomputeenvironment.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.deletecomputeenvironment.post>[0]
      options?: Parameters<typeof client.v1.deletecomputeenvironment.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DeletecomputeenvironmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.deletecomputeenvironment.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.deletecomputeenvironment.post>[0]
        options?: Parameters<typeof client.v1.deletecomputeenvironment.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.deletecomputeenvironment.post>[0]
            options?: Parameters<typeof client.v1.deletecomputeenvironment.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.deletecomputeenvironment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DeletejobqueueKey() {
  return ['v1', '/v1/deletejobqueue', 'POST'] as const
}

export function usePostV1Deletejobqueue<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.deletejobqueue.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.deletejobqueue.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.deletejobqueue.post>[0]
      options?: Parameters<typeof client.v1.deletejobqueue.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DeletejobqueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.deletejobqueue.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.deletejobqueue.post>[0]
        options?: Parameters<typeof client.v1.deletejobqueue.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.deletejobqueue.post>[0]
            options?: Parameters<typeof client.v1.deletejobqueue.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.deletejobqueue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DeleteschedulingpolicyKey() {
  return ['v1', '/v1/deleteschedulingpolicy', 'POST'] as const
}

export function usePostV1Deleteschedulingpolicy<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.deleteschedulingpolicy.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.deleteschedulingpolicy.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.deleteschedulingpolicy.post>[0]
      options?: Parameters<typeof client.v1.deleteschedulingpolicy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DeleteschedulingpolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.deleteschedulingpolicy.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.deleteschedulingpolicy.post>[0]
        options?: Parameters<typeof client.v1.deleteschedulingpolicy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.deleteschedulingpolicy.post>[0]
            options?: Parameters<typeof client.v1.deleteschedulingpolicy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.deleteschedulingpolicy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DeregisterjobdefinitionKey() {
  return ['v1', '/v1/deregisterjobdefinition', 'POST'] as const
}

export function usePostV1Deregisterjobdefinition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.deregisterjobdefinition.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.deregisterjobdefinition.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.deregisterjobdefinition.post>[0]
      options?: Parameters<typeof client.v1.deregisterjobdefinition.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DeregisterjobdefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.deregisterjobdefinition.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.deregisterjobdefinition.post>[0]
        options?: Parameters<typeof client.v1.deregisterjobdefinition.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.deregisterjobdefinition.post>[0]
            options?: Parameters<typeof client.v1.deregisterjobdefinition.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.deregisterjobdefinition.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DescribecomputeenvironmentsKey() {
  return ['v1', '/v1/describecomputeenvironments', 'POST'] as const
}

export function usePostV1Describecomputeenvironments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.describecomputeenvironments.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.describecomputeenvironments.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.describecomputeenvironments.post>[0]
      options?: Parameters<typeof client.v1.describecomputeenvironments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DescribecomputeenvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.describecomputeenvironments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.describecomputeenvironments.post>[0]
        options?: Parameters<typeof client.v1.describecomputeenvironments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.describecomputeenvironments.post>[0]
            options?: Parameters<typeof client.v1.describecomputeenvironments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.describecomputeenvironments.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DescribejobdefinitionsKey() {
  return ['v1', '/v1/describejobdefinitions', 'POST'] as const
}

export function usePostV1Describejobdefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.describejobdefinitions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.describejobdefinitions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.describejobdefinitions.post>[0]
      options?: Parameters<typeof client.v1.describejobdefinitions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DescribejobdefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.describejobdefinitions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.describejobdefinitions.post>[0]
        options?: Parameters<typeof client.v1.describejobdefinitions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.describejobdefinitions.post>[0]
            options?: Parameters<typeof client.v1.describejobdefinitions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.describejobdefinitions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DescribejobqueuesKey() {
  return ['v1', '/v1/describejobqueues', 'POST'] as const
}

export function usePostV1Describejobqueues<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.describejobqueues.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.describejobqueues.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.describejobqueues.post>[0]
      options?: Parameters<typeof client.v1.describejobqueues.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DescribejobqueuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.describejobqueues.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.describejobqueues.post>[0]
        options?: Parameters<typeof client.v1.describejobqueues.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.describejobqueues.post>[0]
            options?: Parameters<typeof client.v1.describejobqueues.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.describejobqueues.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DescribejobsKey() {
  return ['v1', '/v1/describejobs', 'POST'] as const
}

export function usePostV1Describejobs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.describejobs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.describejobs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.describejobs.post>[0]
      options?: Parameters<typeof client.v1.describejobs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DescribejobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.describejobs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.describejobs.post>[0]
        options?: Parameters<typeof client.v1.describejobs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.describejobs.post>[0]
            options?: Parameters<typeof client.v1.describejobs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.describejobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DescribeschedulingpoliciesKey() {
  return ['v1', '/v1/describeschedulingpolicies', 'POST'] as const
}

export function usePostV1Describeschedulingpolicies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.describeschedulingpolicies.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.describeschedulingpolicies.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.describeschedulingpolicies.post>[0]
      options?: Parameters<typeof client.v1.describeschedulingpolicies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DescribeschedulingpoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.describeschedulingpolicies.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.describeschedulingpolicies.post>[0]
        options?: Parameters<typeof client.v1.describeschedulingpolicies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.describeschedulingpolicies.post>[0]
            options?: Parameters<typeof client.v1.describeschedulingpolicies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.describeschedulingpolicies.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ListjobsKey() {
  return ['v1', '/v1/listjobs', 'POST'] as const
}

export function usePostV1Listjobs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.listjobs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.listjobs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.listjobs.post>[0]
      options?: Parameters<typeof client.v1.listjobs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ListjobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.listjobs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.listjobs.post>[0]
        options?: Parameters<typeof client.v1.listjobs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.listjobs.post>[0]
            options?: Parameters<typeof client.v1.listjobs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.listjobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ListschedulingpoliciesKey() {
  return ['v1', '/v1/listschedulingpolicies', 'POST'] as const
}

export function usePostV1Listschedulingpolicies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.listschedulingpolicies.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.listschedulingpolicies.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.listschedulingpolicies.post>[0]
      options?: Parameters<typeof client.v1.listschedulingpolicies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ListschedulingpoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.listschedulingpolicies.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.listschedulingpolicies.post>[0]
        options?: Parameters<typeof client.v1.listschedulingpolicies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.listschedulingpolicies.post>[0]
            options?: Parameters<typeof client.v1.listschedulingpolicies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.listschedulingpolicies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TagsResourceArnKey(params: Parameters<typeof client.v1.tags>[0]) {
  return ['v1', '/v1/tags/{resourceArn}', params] as const
}

export function useGetV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TagsResourceArnKey() {
  return ['v1', '/v1/tags/{resourceArn}', 'POST'] as const
}

export function usePostV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegisterjobdefinitionKey() {
  return ['v1', '/v1/registerjobdefinition', 'POST'] as const
}

export function usePostV1Registerjobdefinition<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.registerjobdefinition.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.registerjobdefinition.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.registerjobdefinition.post>[0]
      options?: Parameters<typeof client.v1.registerjobdefinition.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegisterjobdefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.registerjobdefinition.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.registerjobdefinition.post>[0]
        options?: Parameters<typeof client.v1.registerjobdefinition.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.registerjobdefinition.post>[0]
            options?: Parameters<typeof client.v1.registerjobdefinition.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registerjobdefinition.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SubmitjobKey() {
  return ['v1', '/v1/submitjob', 'POST'] as const
}

export function usePostV1Submitjob<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.submitjob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.submitjob.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.submitjob.post>[0]
      options?: Parameters<typeof client.v1.submitjob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SubmitjobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.submitjob.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.submitjob.post>[0]
        options?: Parameters<typeof client.v1.submitjob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.submitjob.post>[0]
            options?: Parameters<typeof client.v1.submitjob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.submitjob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TerminatejobKey() {
  return ['v1', '/v1/terminatejob', 'POST'] as const
}

export function usePostV1Terminatejob<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.terminatejob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.terminatejob.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.terminatejob.post>[0]
      options?: Parameters<typeof client.v1.terminatejob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TerminatejobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.terminatejob.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.terminatejob.post>[0]
        options?: Parameters<typeof client.v1.terminatejob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.terminatejob.post>[0]
            options?: Parameters<typeof client.v1.terminatejob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.terminatejob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UpdatecomputeenvironmentKey() {
  return ['v1', '/v1/updatecomputeenvironment', 'POST'] as const
}

export function usePostV1Updatecomputeenvironment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.updatecomputeenvironment.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.updatecomputeenvironment.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.updatecomputeenvironment.post>[0]
      options?: Parameters<typeof client.v1.updatecomputeenvironment.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UpdatecomputeenvironmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.updatecomputeenvironment.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.updatecomputeenvironment.post>[0]
        options?: Parameters<typeof client.v1.updatecomputeenvironment.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.updatecomputeenvironment.post>[0]
            options?: Parameters<typeof client.v1.updatecomputeenvironment.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.updatecomputeenvironment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UpdatejobqueueKey() {
  return ['v1', '/v1/updatejobqueue', 'POST'] as const
}

export function usePostV1Updatejobqueue<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.updatejobqueue.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.updatejobqueue.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.updatejobqueue.post>[0]
      options?: Parameters<typeof client.v1.updatejobqueue.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UpdatejobqueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.updatejobqueue.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.updatejobqueue.post>[0]
        options?: Parameters<typeof client.v1.updatejobqueue.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.updatejobqueue.post>[0]
            options?: Parameters<typeof client.v1.updatejobqueue.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.updatejobqueue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UpdateschedulingpolicyKey() {
  return ['v1', '/v1/updateschedulingpolicy', 'POST'] as const
}

export function usePostV1Updateschedulingpolicy<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.updateschedulingpolicy.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.updateschedulingpolicy.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.updateschedulingpolicy.post>[0]
      options?: Parameters<typeof client.v1.updateschedulingpolicy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UpdateschedulingpolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.updateschedulingpolicy.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.updateschedulingpolicy.post>[0]
        options?: Parameters<typeof client.v1.updateschedulingpolicy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.updateschedulingpolicy.post>[0]
            options?: Parameters<typeof client.v1.updateschedulingpolicy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.updateschedulingpolicy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
