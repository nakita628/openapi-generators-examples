import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHostKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnectionKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResourceKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResourceKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource',
  ] as const
}

export function getXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost',
  ] as const
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost',
    'POST',
  ] as const
}

export function usePostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHost<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHostKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost',
    'POST',
  ] as const
}

export function usePostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHost<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHostKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnectionKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost',
    'POST',
  ] as const
}

export function usePostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHost<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections',
    'POST',
  ] as const
}

export function usePostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnections<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts',
    'POST',
  ] as const
}

export function usePostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHosts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResourceKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResourceKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostKey() {
  return [
    '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost',
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost',
    'POST',
  ] as const
}

export function usePostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHost<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
